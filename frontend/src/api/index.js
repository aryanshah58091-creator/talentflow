import { demoStore } from './demoStore';

const getApiBase = () => {
  const envUrl = (import.meta.env.VITE_API_URL || '').trim();
  let base = envUrl;
  if (!base) {
    base = (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'))
      ? 'http://127.0.0.1:8000/api/v1'
      : 'https://talentflow-api-v6ce.onrender.com/api/v1';
  }
  base = base.replace(/\/+$/, '');
  if (!base.endsWith('/api/v1')) {
    base = `${base}/api/v1`;
  }
  return base;
};

export const API = getApiBase();

const getStorage = () => {
  if (typeof window !== 'undefined' && window.localStorage) return window.localStorage;
  if (typeof localStorage !== 'undefined') return localStorage;
  return null;
};

export const isDemoMode = () => {
  const store = getStorage();
  if (!store) return false;
  const token = store.getItem('tf_token');
  return store.getItem('tf_demo_mode') === 'true' || (Boolean(token) && token.startsWith('demo-token-'));
};

export const enableDemoMode = () => {
  const store = getStorage();
  if (store) store.setItem('tf_demo_mode', 'true');
};

export const disableDemoMode = () => {
  const store = getStorage();
  if (store) store.removeItem('tf_demo_mode');
};

export const getToken = () => {
  const store = getStorage();
  if (!store) return null;
  const token = store.getItem('tf_token');
  if (!token || token === 'undefined' || token === 'null') return null;
  return token;
};

export const setToken = (token) => {
  const store = getStorage();
  if (store && token) {
    store.setItem('tf_token', token);
  }
};

export const clearToken = () => {
  const store = getStorage();
  if (store) store.removeItem('tf_token');
};

export const clearAuthStorage = () => {
  const store = getStorage();
  if (store) {
    store.removeItem('tf_token');
    store.removeItem('tf_user');
    store.removeItem('tf_view');
    store.removeItem('tf_pipeline_job');
    store.removeItem('tf_demo_mode');
  }
};

export const unwrapList = (data) => {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.results)) return data.results;
  return [];
};

const extractErrorMessage = (err, fallback) => {
  if (!err) return fallback;
  if (typeof err === 'string') return err;
  if (err.detail) return Array.isArray(err.detail) ? err.detail.join(' ') : String(err.detail);
  if (err.error) return String(err.error);
  if (err.message) return String(err.message);
  if (err.non_field_errors) {
    return Array.isArray(err.non_field_errors)
      ? err.non_field_errors.join(' ')
      : String(err.non_field_errors);
  }
  const keys = Object.keys(err);
  if (keys.length > 0) {
    const val = err[keys[0]];
    return Array.isArray(val) ? `${keys[0]}: ${val.join(', ')}` : `${keys[0]}: ${val}`;
  }
  return fallback;
};

export const api = async (path, opts = {}) => {
  // If active session is running in Demo Mode, handle instantly via client-side demo store
  if (isDemoMode()) {
    try {
      return demoStore.handle(path, opts);
    } catch (e) {
      console.warn('Demo store error, falling through to live API:', e);
    }
  }

  const token = getToken();
  const isFormData = opts.body instanceof FormData;
  const timeoutMs = typeof opts.timeoutMs === 'number' ? opts.timeoutMs : 35000;

  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Token ${token}` } : {}),
    ...(opts.headers || {})
  };

  const controller = new AbortController();
  const externalSignal = opts.signal;
  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort();
    } else {
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }
  }
  const timer = timeoutMs > 0 ? setTimeout(() => controller.abort(), timeoutMs) : null;

  let r;
  try {
    const { timeoutMs: _t, signal: _s, ...fetchOpts } = opts;
    r = await fetch(API + path, { ...fetchOpts, headers, signal: controller.signal });
  } catch (err) {
    // If user is attempting demo login or demo session drops, seamlessly activate demo store
    const isLoginEndpoint = path.startsWith('/auth/token') || path.startsWith('/accounts/register');
    let isDemoCreds = false;
    if (opts.body && typeof opts.body === 'string') {
      isDemoCreds = opts.body.includes('demo_recruiter') || opts.body.includes('demo_candidate');
    }

    if (isLoginEndpoint && isDemoCreds) {
      enableDemoMode();
      return demoStore.handle(path, opts);
    }

    const isAbort = err?.name === 'AbortError';
    const netErr = new Error(
      isAbort
        ? 'Backend request timed out (free cloud tier is spinning up). Please try again or use Quick Demo Access.'
        : 'Unable to reach the live server. Cloud backend may be sleeping—use Quick Demo Access below to explore immediately.'
    );
    netErr.status = 0;
    netErr.isNetworkError = true;
    throw netErr;
  } finally {
    if (timer) clearTimeout(timer);
    if (externalSignal) externalSignal.removeEventListener('abort', onExternalAbort);
  }

  if (!r.ok) {
    // If Render returned 403 or 502/503 during demo login or profile sync, fallback to demo store
    const isLoginEndpoint = path.startsWith('/auth/token') || path.startsWith('/accounts/register');
    let isDemoCreds = false;
    if (opts.body && typeof opts.body === 'string') {
      isDemoCreds = opts.body.includes('demo_recruiter') || opts.body.includes('demo_candidate');
    }

    if ((r.status === 403 || r.status >= 500) && (isDemoCreds || (token && token.startsWith('demo-')))) {
      enableDemoMode();
      return demoStore.handle(path, opts);
    }

    let msg = r.statusText || `Request failed (${r.status})`;
    try {
      const text = await r.text();
      if (text) {
        try {
          const err = JSON.parse(text);
          msg = extractErrorMessage(err, msg);
        } catch {
          if (r.status === 403 && text.includes('policy')) {
            msg = 'Cloud server access restricted by hosting provider policy. Please use Quick Demo Access below.';
          } else if (r.status >= 500) {
            msg = `Server error (${r.status}). Please try again shortly or use Quick Demo Access.`;
          }
        }
      }
    } catch {
      // Keep fallback msg
    }

    if (r.status === 401 && token && !path.startsWith('/auth/token')) {
      clearAuthStorage();
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('tf:unauthorized', { detail: { message: msg } }));
      }
    }

    const apiErr = new Error(msg);
    apiErr.status = r.status;
    throw apiErr;
  }

  if (r.status === 204) return null;

  const contentType = r.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    const text = await r.text();
    try {
      return JSON.parse(text);
    } catch {
      const parseErr = new Error('Server returned an unexpected non-JSON response. Please check API configuration.');
      parseErr.status = r.status;
      throw parseErr;
    }
  }

  return r.json();
};

export const uploadResumeFile = async (file) => {
  if (isDemoMode()) {
    return demoStore.handle('/applications/parse-resume/', {
      method: 'POST'
    });
  }
  const formData = new FormData();
  formData.append('file', file);
  try {
    return await api('/applications/parse-resume/', {
      method: 'POST',
      body: formData
    });
  } catch (err) {
    if (err.isNetworkError) {
      return demoStore.handle('/applications/parse-resume/', { method: 'POST' });
    }
    throw err;
  }
};

export const fetchRecruiterAnalytics = async () => {
  return api('/applications/analytics/');
};
