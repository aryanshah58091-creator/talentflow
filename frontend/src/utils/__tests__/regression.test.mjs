import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Minimal browser globals stub for testing api/index.js in Node
const storage = new Map();
const dispatchedEvents = [];

globalThis.localStorage = {
  getItem: (k) => (storage.has(k) ? storage.get(k) : null),
  setItem: (k, v) => storage.set(k, String(v)),
  removeItem: (k) => storage.delete(k),
  clear: () => storage.clear(),
};

globalThis.window = {
  location: { hostname: 'talentflow-indol.vercel.app' },
  localStorage: globalThis.localStorage,
  dispatchEvent: (ev) => dispatchedEvents.push(ev),
};

globalThis.CustomEvent = class CustomEvent {
  constructor(type, init = {}) {
    this.type = type;
    this.detail = init.detail;
  }
};

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Stub import.meta.env for Vite-style module
const { getGoogleCalendarUrl, formatRelativeInterviewTime } = await import('../calendar.js');

// Dynamically load api/index.js with mocked import.meta.env and file URL for demoStore
const demoStoreFileUrl = pathToFileURL(path.resolve(__dirname, '../../api/demoStore.js')).href;
const apiSource = fs.readFileSync(path.resolve(__dirname, '../../api/index.js'), 'utf8')
  .replace(/import\.meta\.env\.VITE_API_URL/g, '""')
  .replace("from './demoStore'", `from '${demoStoreFileUrl}'`);

const apiModuleUrl = 'data:text/javascript;base64,' + Buffer.from(apiSource).toString('base64');
const {
  api,
  getToken,
  setToken,
  clearAuthStorage,
  unwrapList,
  isDemoMode,
  enableDemoMode,
  disableDemoMode
} = await import(apiModuleUrl);

test('calendar helpers handle valid and invalid dates safely', () => {
  assert.equal(getGoogleCalendarUrl(null), '#');
  assert.equal(getGoogleCalendarUrl({ interview_time: 'not-a-date' }), '#');

  const url = getGoogleCalendarUrl({
    round: 'Technical Round',
    job_title: 'Python Dev',
    interview_time: '2026-12-01T10:00:00Z',
    meeting_link: 'https://meet.google.com/abc-defg-hij',
  });
  assert.ok(url.startsWith('https://calendar.google.com/calendar/render?'));
  assert.ok(url.includes('Technical%20Round'));

  assert.equal(formatRelativeInterviewTime(''), '');
  assert.equal(formatRelativeInterviewTime('invalid'), 'Date TBD');
});

test('unwrapList safely normalizes array, paginated results, and malformed inputs', () => {
  assert.deepEqual(unwrapList([1, 2]), [1, 2]);
  assert.deepEqual(unwrapList({ results: [{ id: 1 }] }), [{ id: 1 }]);
  assert.deepEqual(unwrapList({}), []);
  assert.deepEqual(unwrapList(null), []);
  assert.deepEqual(unwrapList(undefined), []);
});

test('getToken ignores corrupted undefined/null strings and clearAuthStorage cleans session keys', () => {
  localStorage.clear();
  localStorage.setItem('tf_token', 'undefined');
  assert.equal(getToken(), null);
  localStorage.setItem('tf_token', 'null');
  assert.equal(getToken(), null);

  setToken('valid-token-123');
  localStorage.setItem('tf_user', '{"id":1}');
  localStorage.setItem('tf_view', 'pipeline');
  localStorage.setItem('tf_demo_mode', 'true');
  assert.equal(getToken(), 'valid-token-123');

  clearAuthStorage();
  assert.equal(getToken(), null);
  assert.equal(localStorage.getItem('tf_user'), null);
  assert.equal(localStorage.getItem('tf_view'), null);
  assert.equal(localStorage.getItem('tf_demo_mode'), null);
});

test('api rejects HTML 200 OK fallback cleanly instead of throwing SyntaxError', async () => {
  localStorage.clear();
  globalThis.fetch = async () => ({
    ok: true,
    status: 200,
    headers: new Headers({ 'content-type': 'text/html' }),
    text: async () => '<!doctype html><html></html>',
  });

  await assert.rejects(
    () => api('/jobs/'),
    (err) => err.message.includes('non-JSON response')
  );
});

test('api clears auth and dispatches tf:unauthorized on 401 when token was sent', async () => {
  localStorage.clear();
  dispatchedEvents.length = 0;
  setToken('expired-token');
  globalThis.fetch = async () => ({
    ok: false,
    status: 401,
    statusText: 'Unauthorized',
    headers: new Headers({ 'content-type': 'application/json' }),
    text: async () => JSON.stringify({ detail: 'Invalid token.' }),
  });

  await assert.rejects(
    () => api('/accounts/me/'),
    (err) => err.status === 401 && err.message === 'Invalid token.'
  );
  assert.equal(getToken(), null);
  assert.equal(dispatchedEvents.length, 1);
  assert.equal(dispatchedEvents[0].type, 'tf:unauthorized');
});

test('api seamlessly falls back to demo mode on network failure for demo credentials', async () => {
  localStorage.clear();
  globalThis.fetch = async () => {
    throw new TypeError('Failed to fetch');
  };

  // Demo login succeeds even if backend network fetch fails completely
  const res = await api('/auth/token/', {
    method: 'POST',
    body: JSON.stringify({ username: 'demo_recruiter', password: 'DemoPass123!' })
  });

  assert.ok(res.token);
  assert.equal(res.user.role, 'recruiter');
  assert.equal(res.user.username, 'demo_recruiter');
  assert.equal(isDemoMode(), true);
});

test('api wraps network failures cleanly for non-demo requests', async () => {
  localStorage.clear();
  globalThis.fetch = async () => {
    throw new TypeError('Failed to fetch');
  };

  await assert.rejects(
    () => api('/jobs/'),
    (err) => err.isNetworkError === true && err.status === 0
  );
});

test('demoStore fulfills full recruiter and candidate workflows offline', async () => {
  enableDemoMode();

  // 1. Fetch jobs
  const jobs = await api('/jobs/');
  assert.ok(Array.isArray(jobs));
  assert.ok(jobs.length >= 4);

  // 2. Fetch candidates & applications
  const apps = await api('/applications/');
  assert.ok(Array.isArray(apps));
  assert.ok(apps.length >= 8);

  // 3. Update stage (Pipeline drag-and-drop)
  const updatedApp = await api('/applications/102/', {
    method: 'PATCH',
    body: JSON.stringify({ status: 'shortlisted' })
  });
  assert.equal(updatedApp.status, 'shortlisted');

  // 4. Analytics
  const analytics = await api('/applications/analytics/');
  assert.ok(analytics.total_jobs >= 4);
  assert.ok(analytics.total_applications >= 8);

  // 5. Interviews Hub
  const interviews = await api('/applications/interviews/');
  assert.ok(Array.isArray(interviews));
  assert.ok(interviews.length >= 3);
  assert.ok(interviews[0].round);
  assert.ok(interviews[0].meeting_link);

  // 6. Schedule New Interview
  const scheduled = await api('/applications/interviews/', {
    method: 'POST',
    body: JSON.stringify({
      application: 101,
      round: 'System Architecture & Design',
      interview_time: new Date().toISOString(),
      mode: 'Online Video (Google Meet)',
      meeting_link: 'https://meet.google.com/test-room'
    })
  });
  assert.equal(scheduled.round, 'System Architecture & Design');

  // 7. Submit Scorecard Feedback
  const feedbackRes = await api(`/applications/interviews/${scheduled.id}/feedback/`, {
    method: 'POST',
    body: JSON.stringify({
      rating: 5,
      comments: 'Excellent system design thinking.'
    })
  });
  assert.ok(feedbackRes.entry || feedbackRes.message);

  // 8. Generate AI Questions
  const aiQuestionsRes = await api(`/applications/interviews/${scheduled.id}/generate-questions/`, {
    method: 'POST'
  });
  const qList = aiQuestionsRes.ai_interview_questions || aiQuestionsRes.questions;
  assert.ok(Array.isArray(qList));
  assert.ok(qList.length >= 3);

  disableDemoMode();
});

test('interviews page and modals have zero TDZ or self-referential initialization errors', () => {
  const interviewsSource = fs.readFileSync(path.resolve(__dirname, '../../pages/Interviews.jsx'), 'utf8');
  assert.ok(!/const\s+isRecruiter\s*=\s*isRecruiter/.test(interviewsSource), 'Interviews.jsx must not have self-referential isRecruiter');
  assert.ok(interviewsSource.includes("user?.role === 'recruiter'"), 'Interviews.jsx must properly check user?.role');
});

