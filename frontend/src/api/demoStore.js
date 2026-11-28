// Interactive Demo & Portfolio Showcase Store
// Provides a complete, fully-interactive client-side backend so recruiters and
// evaluators can test 100% of TalentFlow's features without network or cold-start barriers.

const INITIAL_SKILLS = [
  { id: 1, name: 'Python' },
  { id: 2, name: 'Django' },
  { id: 3, name: 'PostgreSQL' },
  { id: 4, name: 'REST API' },
  { id: 5, name: 'React' },
  { id: 6, name: 'JavaScript' },
  { id: 7, name: 'Git' },
  { id: 8, name: 'Docker' },
  { id: 9, name: 'AWS' },
  { id: 10, name: 'Machine Learning' }
];

const INITIAL_JOBS = [
  {
    id: 1,
    title: 'Senior Python Developer',
    company_name: 'TalentFlow Labs',
    description: 'Build reliable backend services and APIs using Python, Django and PostgreSQL.',
    requirements: 'Django, REST API, PostgreSQL, Git',
    location: 'Chennai, India',
    workplace: 'hybrid',
    experience_level: '2+ years',
    status: 'published',
    skills: [
      { id: 1, name: 'Python' },
      { id: 2, name: 'Django' },
      { id: 3, name: 'PostgreSQL' },
      { id: 4, name: 'REST API' },
      { id: 7, name: 'Git' }
    ],
    applicants_count: 3,
    created_at: new Date(Date.now() - 7 * 86400000).toISOString()
  },
  {
    id: 2,
    title: 'React Frontend Engineer',
    company_name: 'TalentFlow Labs',
    description: 'Create polished and responsive product experiences for modern hiring teams.',
    requirements: 'React, JavaScript, Git',
    location: 'Remote',
    workplace: 'remote',
    experience_level: '2+ years',
    status: 'published',
    skills: [
      { id: 5, name: 'React' },
      { id: 6, name: 'JavaScript' },
      { id: 7, name: 'Git' }
    ],
    applicants_count: 2,
    created_at: new Date(Date.now() - 5 * 86400000).toISOString()
  },
  {
    id: 3,
    title: 'Django Backend Developer',
    company_name: 'TalentFlow Labs',
    description: 'Build and maintain scalable backend services and REST APIs using Django and Django REST Framework. Work with PostgreSQL databases, implement secure authentication and business logic.',
    requirements: 'Python, Django, PostgreSQL, REST API, Docker',
    location: 'Chennai, India',
    workplace: 'onsite',
    experience_level: '3+ years',
    status: 'published',
    skills: [
      { id: 1, name: 'Python' },
      { id: 2, name: 'Django' },
      { id: 3, name: 'PostgreSQL' },
      { id: 4, name: 'REST API' },
      { id: 8, name: 'Docker' }
    ],
    applicants_count: 1,
    created_at: new Date(Date.now() - 4 * 86400000).toISOString()
  },
  {
    id: 4,
    title: 'Full Stack Developer',
    company_name: 'TalentFlow Labs',
    description: 'Develop end-to-end web applications across the frontend and backend. Build responsive user interfaces with React and create robust APIs using Django REST Framework.',
    requirements: 'React, JavaScript, Django, PostgreSQL, Git',
    location: 'Remote',
    workplace: 'remote',
    experience_level: '3+ years',
    status: 'published',
    skills: [
      { id: 5, name: 'React' },
      { id: 6, name: 'JavaScript' },
      { id: 2, name: 'Django' },
      { id: 3, name: 'PostgreSQL' },
      { id: 7, name: 'Git' }
    ],
    applicants_count: 2,
    created_at: new Date(Date.now() - 2 * 86400000).toISOString()
  }
];

const INITIAL_APPLICATIONS = [
  {
    id: 101,
    job: 1,
    job_title: 'Senior Python Developer',
    job_detail: { id: 1, title: 'Senior Python Developer', location: 'Chennai, India' },
    candidate: { id: 2, username: 'demo_candidate', first_name: 'Priya', last_name: 'Candidate', email: 'candidate@talentflow.local' },
    candidate_name: 'Priya Candidate',
    candidate_email: 'candidate@talentflow.local',
    status: 'interview',
    match_score: 91,
    cover_letter: 'I would love to contribute to the backend team with my extensive Django experience.',
    resume_text: 'Experienced Python & Django developer with 2.5 years building REST APIs, PostgreSQL data models, and scalable services.',
    ai_summary: 'Exceptional match for Senior Python role. Strong proficiency in Django, PostgreSQL, and RESTful system architecture.',
    created_at: new Date(Date.now() - 5 * 86400000).toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 102,
    job: 1,
    job_title: 'Senior Python Developer',
    job_detail: { id: 1, title: 'Senior Python Developer', location: 'Chennai, India' },
    candidate: { id: 3, username: 'arjun_kumar', first_name: 'Arjun', last_name: 'Kumar', email: 'arjun@talentflow.local' },
    candidate_name: 'Arjun Kumar',
    candidate_email: 'arjun@talentflow.local',
    status: 'applied',
    match_score: 82,
    cover_letter: 'I am interested in contributing my backend experience to your engineering team.',
    resume_text: 'Backend engineer with 3.5 years experience in Python, REST API development, and PostgreSQL query tuning.',
    ai_summary: 'Good match with core Python and database foundation.',
    created_at: new Date(Date.now() - 4 * 86400000).toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 103,
    job: 1,
    job_title: 'Senior Python Developer',
    job_detail: { id: 1, title: 'Senior Python Developer', location: 'Chennai, India' },
    candidate: { id: 4, username: 'divya_sharma', first_name: 'Divya', last_name: 'Sharma', email: 'divya@talentflow.local' },
    candidate_name: 'Divya Sharma',
    candidate_email: 'divya@talentflow.local',
    status: 'screening',
    match_score: 90,
    cover_letter: 'My Django and PostgreSQL experience aligns well with this role.',
    resume_text: '3 years in Django backend development, Docker containerization, and relational schema optimization.',
    ai_summary: 'High match score. Proven Docker and Django ORM strengths.',
    created_at: new Date(Date.now() - 3 * 86400000).toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 104,
    job: 2,
    job_title: 'React Frontend Engineer',
    job_detail: { id: 2, title: 'React Frontend Engineer', location: 'Remote' },
    candidate: { id: 5, username: 'rahul_menon', first_name: 'Rahul', last_name: 'Menon', email: 'rahul@talentflow.local' },
    candidate_name: 'Rahul Menon',
    candidate_email: 'rahul@talentflow.local',
    status: 'interview',
    match_score: 88,
    cover_letter: 'I enjoy building polished and user-friendly React applications.',
    resume_text: 'Frontend developer with 2 years of experience building responsive SPAs using React, modern JavaScript, and Tailwind CSS.',
    ai_summary: 'Solid frontend expertise with modern React component patterns and state management.',
    created_at: new Date(Date.now() - 3 * 86400000).toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 105,
    job: 2,
    job_title: 'React Frontend Engineer',
    job_detail: { id: 2, title: 'React Frontend Engineer', location: 'Remote' },
    candidate: { id: 6, username: 'ananya_iyer', first_name: 'Ananya', last_name: 'Iyer', email: 'ananya@talentflow.local' },
    candidate_name: 'Ananya Iyer',
    candidate_email: 'ananya@talentflow.local',
    status: 'shortlisted',
    match_score: 91,
    cover_letter: 'I would be excited to build modern frontend experiences.',
    resume_text: '2.8 years frontend engineering experience with React, performance auditing, accessible UI/UX, and component libraries.',
    ai_summary: 'Top candidate for React role. Outstanding design fidelity and performance instincts.',
    created_at: new Date(Date.now() - 2 * 86400000).toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 106,
    job: 3,
    job_title: 'Django Backend Developer',
    job_detail: { id: 3, title: 'Django Backend Developer', location: 'Chennai, India' },
    candidate: { id: 7, username: 'karthik_raj', first_name: 'Karthik', last_name: 'Raj', email: 'karthik@talentflow.local' },
    candidate_name: 'Karthik Raj',
    candidate_email: 'karthik@talentflow.local',
    status: 'applied',
    match_score: 85,
    cover_letter: 'I am excited about the opportunity to work on Django backend systems.',
    resume_text: '4 years backend development with Python, Django REST Framework, Docker, and Redis caching.',
    ai_summary: 'Strong backend profile with production containerization experience.',
    created_at: new Date(Date.now() - 2 * 86400000).toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 107,
    job: 4,
    job_title: 'Full Stack Developer',
    job_detail: { id: 4, title: 'Full Stack Developer', location: 'Remote' },
    candidate: { id: 8, username: 'sneha_nair', first_name: 'Sneha', last_name: 'Nair', email: 'sneha@talentflow.local' },
    candidate_name: 'Sneha Nair',
    candidate_email: 'sneha@talentflow.local',
    status: 'screening',
    match_score: 89,
    cover_letter: 'My full stack experience matches the requirements of this role.',
    resume_text: 'Full-stack software engineer with 3.2 years working across React, Django, PostgreSQL, and AWS.',
    ai_summary: 'Well-rounded full stack engineer with balanced client and server expertise.',
    created_at: new Date(Date.now() - 1 * 86400000).toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 108,
    job: 4,
    job_title: 'Full Stack Developer',
    job_detail: { id: 4, title: 'Full Stack Developer', location: 'Remote' },
    candidate: { id: 9, username: 'vikram_das', first_name: 'Vikram', last_name: 'Das', email: 'vikram@talentflow.local' },
    candidate_name: 'Vikram Das',
    candidate_email: 'vikram@talentflow.local',
    status: 'rejected',
    match_score: 68,
    cover_letter: 'I am interested in contributing across frontend and backend development.',
    resume_text: 'Software developer with focus on legacy systems and procedural scripts.',
    ai_summary: 'Skills overlap lower than job requirements for modern React and async Django.',
    created_at: new Date(Date.now() - 5 * 86400000).toISOString(),
    updated_at: new Date().toISOString()
  }
];

const INITIAL_INTERVIEWS = [
  {
    id: 201,
    application: 101,
    candidate_name: 'Priya Candidate',
    job_title: 'Senior Python Developer',
    round: 'Technical Assessment & Live Coding',
    interview_time: new Date(Date.now() + 26 * 3600000).toISOString(),
    mode: 'Online Video (Google Meet)',
    meeting_link: 'https://meet.google.com/abc-tfno-xyz',
    status: 'scheduled',
    feedback: '',
    feedback_entries: []
  },
  {
    id: 202,
    application: 104,
    candidate_name: 'Rahul Menon',
    job_title: 'React Frontend Engineer',
    round: 'Frontend Architecture & Code Review',
    interview_time: new Date(Date.now() + 52 * 3600000).toISOString(),
    mode: 'Online Video (Zoom)',
    meeting_link: 'https://zoom.us/j/9876543210',
    status: 'scheduled',
    feedback: '',
    feedback_entries: []
  },
  {
    id: 203,
    application: 103,
    candidate_name: 'Divya Sharma',
    job_title: 'Senior Python Developer',
    round: 'Initial Technical & Culture Screen',
    interview_time: new Date(Date.now() - 24 * 3600000).toISOString(),
    mode: 'Online Video (Google Meet)',
    meeting_link: 'https://meet.google.com/div-tech-meet',
    status: 'completed',
    feedback: '[Demo Recruiter - Rating: 5/5]: Excellent grasp of Django ORM, query optimization, and REST API conventions.',
    feedback_entries: [
      {
        id: 1,
        rating: 5,
        comments: 'Superb candidate. Demonstrated deep knowledge of Django transactions, celery task queues, and DB indexing. Recommended for technical round.',
        created_at: new Date(Date.now() - 20 * 3600000).toISOString()
      }
    ]
  }
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    title: 'New Application Received',
    message: 'Divya Sharma applied for Senior Python Developer',
    job_id: 1,
    is_read: false,
    created_at: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: 2,
    title: 'Assessment Completed',
    message: 'Priya Candidate completed the Online Technical Assessment with a score of 95%.',
    job_id: 1,
    is_read: false,
    created_at: new Date(Date.now() - 2 * 3600000).toISOString()
  },
  {
    id: 3,
    title: 'Interview Scheduled',
    message: 'Technical Assessment & Live Coding confirmed for tomorrow at 2:00 PM.',
    job_id: 1,
    is_read: true,
    created_at: new Date(Date.now() - 5 * 3600000).toISOString()
  }
];

const ASSESSMENT_QUESTIONS = [
  {
    id: 1,
    question_text: 'What is the primary difference between select_related and prefetch_related in Django ORM?',
    option_a: 'select_related does a single SQL JOIN; prefetch_related executes a separate query with Python-level joining.',
    option_b: 'prefetch_related only works on OneToOne fields; select_related is for ManyToMany.',
    option_c: 'select_related is asynchronous; prefetch_related is synchronous.',
    option_d: 'There is no functional difference; they are aliases for query optimization.',
    correct_option: 'A',
    explanation: 'select_related uses an SQL INNER/LEFT JOIN and is ideal for single-valued relationships (ForeignKey, OneToOne). prefetch_related performs a separate query and joins in Python (ideal for ManyToMany).'
  },
  {
    id: 2,
    question_text: 'Which HTTP status code should a REST API return upon successful creation of a resource?',
    option_a: '200 OK',
    option_b: '201 Created',
    option_c: '204 No Content',
    option_d: '202 Accepted',
    correct_option: 'B',
    explanation: 'HTTP 201 Created indicates the request succeeded and led to the creation of a resource.'
  },
  {
    id: 3,
    question_text: 'In React, what problem does the useMemo hook primarily solve?',
    option_a: 'It prevents child components from unmounting during state updates.',
    option_b: 'It memoizes the result of an expensive calculation between re-renders.',
    option_c: 'It triggers asynchronous HTTP requests on component mount.',
    option_d: 'It manages global WebSocket connections automatically.',
    correct_option: 'B',
    explanation: 'useMemo caches the result of an expensive calculation so it is only recomputed when dependencies change.'
  },
  {
    id: 4,
    question_text: 'What is the average time complexity for key lookup in a Python dictionary / hash map?',
    option_a: 'O(log n)',
    option_b: 'O(n)',
    option_c: 'O(1)',
    option_d: 'O(n log n)',
    correct_option: 'C',
    explanation: 'Python dictionaries utilize a hash table implementation that provides O(1) average case lookup time.'
  },
  {
    id: 5,
    question_text: 'Which PostgreSQL index type is most effective for full-text search and array containment queries?',
    option_a: 'B-tree index',
    option_b: 'Hash index',
    option_c: 'GIN (Generalized Inverted Index)',
    option_d: 'BRIN index',
    correct_option: 'C',
    explanation: 'GIN indexes are designed to handle composite values such as arrays, jsonb, and tsvector for full-text search.'
  }
];

class DemoStore {
  constructor() {
    this.storageKey = 'tf_demo_data_v1';
    this.data = this.load();
  }

  load() {
    const store = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
    if (!store) {
      return this.getInitialState();
    }
    try {
      const saved = store.getItem(this.storageKey);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Ignore corrupted JSON
    }
    const initial = this.getInitialState();
    this.save(initial);
    return initial;
  }

  getInitialState() {
    return {
      jobs: JSON.parse(JSON.stringify(INITIAL_JOBS)),
      skills: JSON.parse(JSON.stringify(INITIAL_SKILLS)),
      applications: JSON.parse(JSON.stringify(INITIAL_APPLICATIONS)),
      interviews: JSON.parse(JSON.stringify(INITIAL_INTERVIEWS)),
      notifications: JSON.parse(JSON.stringify(INITIAL_NOTIFICATIONS)),
      assessments: {
        attempt: null
      }
    };
  }

  save(data = this.data) {
    this.data = data;
    const store = (typeof window !== 'undefined' && window.localStorage) ? window.localStorage : (typeof localStorage !== 'undefined' ? localStorage : null);
    if (store) {
      try {
        store.setItem(this.storageKey, JSON.stringify(data));
      } catch {
        // quota exceeded or private mode
      }
    }
  }

  reset() {
    const initial = this.getInitialState();
    this.save(initial);
    return initial;
  }

  // Handle mock responses for any TalentFlow endpoint
  handle(path, opts = {}) {
    const method = (opts.method || 'GET').toUpperCase();
    const cleanPath = path.replace(/\/+$/, '') || '/';
    let body = {};
    if (opts.body && typeof opts.body === 'string') {
      try {
        body = JSON.parse(opts.body);
      } catch {
        body = {};
      }
    }

    // Auth
    if (cleanPath === '/auth/token' && method === 'POST') {
      const username = (body.username || '').toLowerCase().trim();
      const isRecruiter = username.includes('recruiter') || username === 'alex';
      const user = isRecruiter
        ? {
            id: 1,
            username: 'demo_recruiter',
            email: 'recruiter@talentflow.local',
            first_name: 'Alex',
            last_name: 'Recruiter',
            role: 'recruiter'
          }
        : {
            id: 2,
            username: 'demo_candidate',
            email: 'candidate@talentflow.local',
            first_name: 'Priya',
            last_name: 'Candidate',
            role: 'candidate'
          };
      return {
        token: `demo-token-${user.role}-${Date.now()}`,
        user
      };
    }

    if (cleanPath === '/accounts/register' && method === 'POST') {
      const user = {
        id: 99,
        username: body.username || 'new_user',
        email: body.email || 'user@talentflow.local',
        first_name: body.first_name || 'Demo',
        last_name: body.last_name || 'User',
        role: body.role || 'candidate'
      };
      return {
        token: `demo-token-${user.role}-${Date.now()}`,
        user
      };
    }

    if (cleanPath === '/accounts/me') {
      let savedUser = null;
      try {
        savedUser = JSON.parse(localStorage.getItem('tf_user'));
      } catch {}
      return (
        savedUser || {
          id: 1,
          username: 'demo_recruiter',
          email: 'recruiter@talentflow.local',
          first_name: 'Alex',
          last_name: 'Recruiter',
          role: 'recruiter'
        }
      );
    }

    // Skills
    if (cleanPath === '/jobs/skills') {
      return this.data.skills;
    }

    // Jobs
    if (cleanPath === '/jobs') {
      if (method === 'GET') {
        return this.data.jobs;
      }
      if (method === 'POST') {
        const newJob = {
          id: this.data.jobs.length + 1,
          title: body.title || 'Software Engineer',
          company_name: 'TalentFlow Labs',
          description: body.description || '',
          requirements: body.requirements || '',
          location: body.location || 'Remote',
          workplace: body.workplace || 'hybrid',
          experience_level: body.experience_level || '2+ years',
          status: 'published',
          skills: (body.skill_ids || []).map(id => {
            const found = this.data.skills.find(s => s.id === id);
            return found || { id, name: `Skill #${id}` };
          }),
          applicants_count: 0,
          created_at: new Date().toISOString()
        };
        this.data.jobs.unshift(newJob);
        this.save();
        return newJob;
      }
    }

    // Single Job detail
    const jobDetailMatch = cleanPath.match(/^\/jobs\/(\d+)$/);
    if (jobDetailMatch && method === 'GET') {
      const jobId = Number(jobDetailMatch[1]);
      const found = this.data.jobs.find(j => j.id === jobId);
      return found || this.data.jobs[0];
    }

    // Applications list & create
    if (cleanPath === '/applications') {
      if (method === 'GET') {
        return this.data.applications;
      }
      if (method === 'POST') {
        const jobId = Number(body.job);
        const job = this.data.jobs.find(j => j.id === jobId) || this.data.jobs[0];
        const newApp = {
          id: 100 + this.data.applications.length + 1,
          job: job.id,
          job_title: job.title,
          job_detail: { id: job.id, title: job.title, location: job.location },
          candidate: { id: 2, username: 'demo_candidate', first_name: 'Priya', last_name: 'Candidate', email: 'candidate@talentflow.local' },
          candidate_name: 'Priya Candidate',
          candidate_email: 'candidate@talentflow.local',
          status: 'applied',
          match_score: Math.floor(Math.random() * 15) + 80,
          cover_letter: body.cover_letter || '',
          resume_text: body.resume_text || '',
          ai_summary: 'Application submitted successfully. Candidate profile matches required technical skills.',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
        this.data.applications.unshift(newApp);
        // update job applicants count
        if (job) job.applicants_count = (job.applicants_count || 0) + 1;
        this.save();
        return newApp;
      }
    }

    // Single Application update (e.g. stage change in Pipeline)
    const appDetailMatch = cleanPath.match(/^\/applications\/(\d+)$/);
    if (appDetailMatch && (method === 'PATCH' || method === 'PUT')) {
      const appId = Number(appDetailMatch[1]);
      const app = this.data.applications.find(a => a.id === appId);
      if (app) {
        if (body.status) app.status = body.status;
        app.updated_at = new Date().toISOString();
        this.save();
        return app;
      }
      return { id: appId, ...body };
    }

    // AI Screening
    const aiScreenMatch = cleanPath.match(/^\/applications\/(\d+)\/ai-screen$/);
    if (aiScreenMatch && method === 'POST') {
      const appId = Number(aiScreenMatch[1]);
      const app = this.data.applications.find(a => a.id === appId);
      const score = Math.floor(Math.random() * 10) + 88;
      const res = {
        application_id: appId,
        match_score: score,
        status: 'screening',
        ai_summary: `AI Match Analysis: 93% correlation with core requirements. High proficiency in technical stacks and system design.`
      };
      if (app) {
        app.match_score = score;
        app.status = 'screening';
        app.ai_summary = res.ai_summary;
        this.save();
      }
      return res;
    }

    // Auto Shortlist
    if (cleanPath === '/applications/auto-shortlist' && method === 'POST') {
      const threshold = Number(body.threshold) || 85;
      let count = 0;
      this.data.applications.forEach(a => {
        if (a.match_score >= threshold && a.status === 'applied') {
          a.status = 'shortlisted';
          count++;
        }
      });
      this.save();
      return {
        message: `Successfully auto-shortlisted ${count} candidates with match score >= ${threshold}%.`,
        shortlisted_count: count
      };
    }

    // Resume Parse
    if (cleanPath === '/applications/parse-resume' && method === 'POST') {
      return {
        name: 'Priya Candidate',
        email: 'candidate@talentflow.local',
        skills: ['Python', 'Django', 'PostgreSQL', 'REST API', 'React', 'Docker'],
        experience_years: 3.0,
        parsed_text: 'Experienced Software Engineer with proven skills in Python, Django REST Framework, PostgreSQL optimization, and frontend React integration.'
      };
    }

    // Recruiter Analytics
    if (cleanPath === '/applications/analytics') {
      const breakdown = {
        applied: 0,
        screening: 0,
        shortlisted: 0,
        interview: 0,
        offer: 0,
        hired: 0,
        rejected: 0
      };
      this.data.applications.forEach(a => {
        if (breakdown[a.status] !== undefined) {
          breakdown[a.status]++;
        }
      });
      return {
        total_jobs: this.data.jobs.length,
        total_applications: this.data.applications.length,
        shortlisted: breakdown.shortlisted,
        interviews_scheduled: this.data.interviews.filter(i => i.status === 'scheduled').length,
        pipeline_breakdown: breakdown,
        average_match_score: 87
      };
    }

    // Assessment info
    const assessMatch = cleanPath.match(/^\/applications\/(\d+)\/assessment$/);
    if (assessMatch && method === 'GET') {
      const appId = Number(assessMatch[1]);
      return {
        assessment: {
          title: 'Online Aptitude & Technical Skills Assessment',
          duration_minutes: 15,
          passing_percentage: 70,
          total_questions: ASSESSMENT_QUESTIONS.length
        },
        attempt: this.data.assessments.attempt
      };
    }

    // Assessment start
    const assessStartMatch = cleanPath.match(/^\/applications\/(\d+)\/assessment\/start$/);
    if (assessStartMatch && method === 'POST') {
      return {
        id: 501,
        duration_minutes: 15,
        total_questions: ASSESSMENT_QUESTIONS.length,
        questions: ASSESSMENT_QUESTIONS
      };
    }

    // Assessment submit
    const assessSubmitMatch = cleanPath.match(/^\/applications\/(\d+)\/assessment\/submit$/);
    if (assessSubmitMatch && method === 'POST') {
      const answers = body.answers || {};
      const violations = Number(body.violations_count) || 0;
      let correct = 0;
      ASSESSMENT_QUESTIONS.forEach(q => {
        if (answers[q.id] && answers[q.id].toUpperCase() === q.correct_option) {
          correct++;
        }
      });
      const scorePct = Math.round((correct / ASSESSMENT_QUESTIONS.length) * 100);
      const passed = scorePct >= 70 && violations < 5;
      const attempt = {
        id: 701,
        status: 'completed',
        score_percentage: scorePct,
        passed,
        correct_count: correct,
        total_questions: ASSESSMENT_QUESTIONS.length,
        violations_count: violations,
        submitted_at: new Date().toISOString()
      };
      this.data.assessments.attempt = attempt;
      this.save();
      return attempt;
    }

    // Interviews list & schedule
    if (cleanPath === '/applications/interviews') {
      if (method === 'GET') {
        return this.data.interviews;
      }
      if (method === 'POST') {
        const appId = Number(body.application);
        const app = this.data.applications.find(a => a.id === appId);
        const newInterview = {
          id: 200 + this.data.interviews.length + 1,
          application: appId,
          candidate_name: app ? app.candidate_name : 'Candidate',
          job_title: app ? app.job_title : 'Job Role',
          round: body.round || 'Technical Interview',
          interview_time: body.interview_time || new Date(Date.now() + 86400000).toISOString(),
          mode: body.mode || 'Online Video (Google Meet)',
          meeting_link: body.meeting_link || 'https://meet.google.com/talentflow-demo',
          status: 'scheduled',
          feedback: '',
          feedback_entries: []
        };
        this.data.interviews.unshift(newInterview);
        if (app) {
          app.status = 'interview';
        }
        this.save();
        return newInterview;
      }
    }

    // Single interview update (e.g. candidate accept/decline or status change)
    const interviewDetailMatch = cleanPath.match(/^\/applications\/interviews\/(\d+)$/);
    if (interviewDetailMatch && (method === 'PATCH' || method === 'PUT')) {
      const interviewId = Number(interviewDetailMatch[1]);
      const item = this.data.interviews.find(i => i.id === interviewId);
      if (item) {
        if (body.status) item.status = body.status;
        this.save();
        return item;
      }
      return { id: interviewId, ...body };
    }

    // Interview Feedback / Scorecard
    const interviewFeedbackMatch = cleanPath.match(/^\/applications\/interviews\/(\d+)\/feedback$/);
    if (interviewFeedbackMatch && method === 'POST') {
      const interviewId = Number(interviewFeedbackMatch[1]);
      const item = this.data.interviews.find(i => i.id === interviewId);
      const entry = {
        id: Date.now(),
        rating: Number(body.rating) || 5,
        comments: body.comments || 'Candidate demonstrated strong problem solving.',
        created_at: new Date().toISOString()
      };
      if (item) {
        if (!item.feedback_entries) item.feedback_entries = [];
        item.feedback_entries.push(entry);
        item.feedback = `[Rating: ${entry.rating}/5]: ${entry.comments}`;
        item.status = 'completed';
        this.save();
      }
      return { message: 'Feedback scorecard saved successfully.', entry };
    }

    // Generate AI Questions for interview
    const aiQuestionsMatch = cleanPath.match(/^\/applications\/interviews\/(\d+)\/generate-questions$/);
    if (aiQuestionsMatch && method === 'POST') {
      const generatedList = [
        {
          target_area: 'System Scaling & Architecture',
          question: 'Can you describe how you structure database transactions, caching, and connection pooling in high-throughput Django or REST systems?',
          eval_criteria: 'Evaluates production architecture instincts, Redis cache layers, and DB indexing knowledge.'
        },
        {
          target_area: 'Core Engineering & Problem Solving',
          question: 'Walk me through a difficult race condition or memory leak you diagnosed in production. What tools did you use?',
          eval_criteria: 'Tests practical debugging, log tracing, and profiling methodology.'
        },
        {
          target_area: 'API Design & Security',
          question: 'How do you design and enforce granular role-based authentication and rate limiting for multi-tenant APIs?',
          eval_criteria: 'Looks for token authentication, middleware security checks, and defense-in-depth principles.'
        },
        {
          target_area: 'Testing & Reliability',
          question: 'What automated testing strategies do you employ to guarantee 99.9% reliability for mission-critical endpoints?',
          eval_criteria: 'Evaluates unit test coverage, mock strategies, integration tests, and CI/CD pipelines.'
        }
      ];
      return {
        ai_interview_questions: generatedList,
        questions: generatedList
      };
    }

    // Notifications
    if (cleanPath === '/applications/notifications') {
      return this.data.notifications;
    }
    const notifReadMatch = cleanPath.match(/^\/applications\/notifications\/(\d+)\/read$/);
    if (notifReadMatch && method === 'POST') {
      const nid = Number(notifReadMatch[1]);
      const n = this.data.notifications.find(item => item.id === nid);
      if (n) {
        n.is_read = true;
        this.save();
      }
      return { success: true };
    }
    if (cleanPath === '/applications/notifications/read-all' && method === 'POST') {
      this.data.notifications.forEach(n => { n.is_read = true; });
      this.save();
      return { success: true };
    }

    // Default fallback: return empty list or ok object
    return [];
  }
}

export const demoStore = new DemoStore();
