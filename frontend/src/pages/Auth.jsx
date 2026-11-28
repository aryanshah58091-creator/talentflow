import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { api, enableDemoMode } from '../api';
import { demoStore } from '../api/demoStore';

export default function Auth({ onLogin, initialError = '' }) {
  const [mode, setMode] = useState('login');

  const [form, setForm] = useState({
    username: 'demo_recruiter',
    email: 'recruiter@talentflow.local',
    password: 'DemoPass123!',
    first_name: 'Alex',
    last_name: 'Recruiter',
    role: 'recruiter'
  });

  const [err, setErr] = useState(initialError);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialError) setErr(initialError);
  }, [initialError]);

  const launchInstantDemo = (role = 'recruiter') => {
    setErr('');
    setLoading(true);
    enableDemoMode();
    try {
      const data = demoStore.handle('/auth/token', {
        method: 'POST',
        body: JSON.stringify({
          username: `demo_${role}`,
          password: 'DemoPass123!'
        })
      });
      localStorage.setItem('tf_token', data.token);
      localStorage.setItem('tf_user', JSON.stringify(data.user));
      onLogin(data.user);
    } catch (e) {
      setErr(e.message || 'Demo launch failed.');
    } finally {
      setLoading(false);
    }
  };

  const setDemoCredentials = (role) => {
    setErr('');
    if (role === 'recruiter') {
      setForm({
        ...form,
        username: 'demo_recruiter',
        email: 'recruiter@talentflow.local',
        password: 'DemoPass123!',
        first_name: 'Alex',
        last_name: 'Recruiter',
        role: 'recruiter'
      });
    } else {
      setForm({
        ...form,
        username: 'demo_candidate',
        email: 'candidate@talentflow.local',
        password: 'DemoPass123!',
        first_name: 'Priya',
        last_name: 'Candidate',
        role: 'candidate'
      });
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    setLoading(true);

    const isDemoAccount =
      form.username.trim() === 'demo_recruiter' ||
      form.username.trim() === 'demo_candidate';

    try {
      let data;

      if (mode === 'login') {
        data = await api('/auth/token/', {
          method: 'POST',
          body: JSON.stringify({
            username: form.username.trim(),
            password: form.password
          })
        });
      } else {
        data = await api('/accounts/register/', {
          method: 'POST',
          body: JSON.stringify({
            ...form,
            username: form.username.trim(),
            email: form.email.trim()
          })
        });
      }

      const authToken = data?.token;
      if (!authToken) {
        throw new Error('Authentication token missing from server response.');
      }
      localStorage.setItem('tf_token', authToken);

      let u = data?.user;
      if (!u || !u.id) {
        u = await api('/accounts/me/', {
          headers: {
            Authorization: `Token ${authToken}`
          }
        });
      }

      if (!u || !u.id) {
        throw new Error('Unable to load user profile after authentication.');
      }

      localStorage.setItem('tf_user', JSON.stringify(u));
      onLogin(u);
    } catch (e) {
      // If logging in as demo recruiter or demo candidate and network/cloud policy blocks it,
      // seamlessly enter interactive demo mode without failing
      if (isDemoAccount) {
        console.warn('Network issue encountered during demo login. Activating interactive demo mode fallback.');
        launchInstantDemo(form.username.includes('candidate') ? 'candidate' : 'recruiter');
        return;
      }

      localStorage.removeItem('tf_token');
      localStorage.removeItem('tf_user');
      setErr(e.message || 'Authentication failed. Please try again or use Quick Demo Access.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth">
      <div className="authCard">
        <div className="brand big">
          <span className="sparkleIcon">✦</span>Talent<span className="accentText">Flow</span>
        </div>

        <p className="muted">
          Modern AI-assisted recruitment platform
        </p>

        <div style={{ display: 'flex', background: '#f1f5f9', padding: '4px', borderRadius: '12px', marginBottom: '20px' }}>
          <button
            type="button"
            style={{
              flex: 1,
              border: 0,
              padding: '8px',
              borderRadius: '9px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              background: mode === 'login' ? '#fff' : 'transparent',
              color: mode === 'login' ? '#0f172a' : '#64748b',
              boxShadow: mode === 'login' ? '0 2px 6px rgba(0,0,0,0.06)' : 'none',
              transition: 'all 0.2s'
            }}
            onClick={() => { setMode('login'); setErr(''); }}
          >
            Sign In
          </button>
          <button
            type="button"
            style={{
              flex: 1,
              border: 0,
              padding: '8px',
              borderRadius: '9px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              background: mode === 'register' ? '#fff' : 'transparent',
              color: mode === 'register' ? '#0f172a' : '#64748b',
              boxShadow: mode === 'register' ? '0 2px 6px rgba(0,0,0,0.06)' : 'none',
              transition: 'all 0.2s'
            }}
            onClick={() => { setMode('register'); setErr(''); }}
          >
            Create Account
          </button>
        </div>

        {err && (
          <div className="alert alertError" style={{flexDirection:'column',alignItems:'flex-start',gap:'10px'}}>
            <span>{err}</span>
            <button
              type="button"
              style={{
                background:'#4f46e5',
                color:'#ffffff',
                border:0,
                padding:'6px 12px',
                borderRadius:'6px',
                fontSize:'12px',
                fontWeight:600,
                cursor:'pointer',
                display:'inline-flex',
                alignItems:'center',
                gap:'6px'
              }}
              onClick={() => launchInstantDemo('recruiter')}
            >
              <Sparkles size={13}/> Enter Interactive Showcase Mode
            </button>
          </div>
        )}

        <form onSubmit={submit}>
          {mode === 'register' && (
            <>
              <div className="formRow">
                <input
                  placeholder="First name"
                  value={form.first_name}
                  onChange={e =>
                    setForm({ ...form, first_name: e.target.value })
                  }
                  required
                />

                <input
                  placeholder="Last name"
                  value={form.last_name}
                  onChange={e =>
                    setForm({ ...form, last_name: e.target.value })
                  }
                  required
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <label htmlFor="auth-role" style={{ fontSize: '12.5px', fontWeight: 600, color: '#475569', whiteSpace: 'nowrap' }}>Account Role:</label>
                <select
                  id="auth-role"
                  value={form.role}
                  onChange={e =>
                    setForm({ ...form, role: e.target.value })
                  }
                >
                  <option value="candidate">Candidate (Job Seeker)</option>
                  <option value="recruiter">Recruiter (Hiring Manager)</option>
                </select>
              </div>
            </>
          )}

          <input
            placeholder="Username"
            value={form.username}
            onChange={e =>
              setForm({ ...form, username: e.target.value })
            }
            required
          />

          {mode === 'register' && (
            <input
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={e =>
                setForm({ ...form, email: e.target.value })
              }
              required
            />
          )}

          <input
            type="password"
            placeholder={mode === 'register' ? 'Password (min 8 characters)' : 'Password'}
            minLength={mode === 'register' ? 8 : undefined}
            value={form.password}
            onChange={e =>
              setForm({ ...form, password: e.target.value })
            }
            required
          />

          <button className="primary wide" disabled={loading}>
            {loading ? 'Authenticating...' : (mode === 'login' ? 'Sign In to TalentFlow' : 'Create Account')}
            <ArrowUpRight size={15} />
          </button>
        </form>

        <div className="demoBox" style={{marginTop:'22px'}}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'10px'}}>
            <span style={{fontWeight:600,color:'#334155',fontSize:'12.5px'}}>⚡ Quick Demo Access</span>
            <span style={{fontSize:'11.5px',color:'#64748b'}}>Instant Interactive Access</span>
          </div>
          <div className="demoActions" style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'10px'}}>
            <button
              type="button"
              className="demoBtn"
              style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'4px',padding:'12px 10px'}}
              onClick={() => launchInstantDemo('recruiter')}
            >
              <b style={{fontSize:'13px',color:'#0f172a'}}>Demo Recruiter</b>
              <small style={{fontSize:'11px',color:'#64748b'}}>Hiring pipeline & AI</small>
            </button>
            <button
              type="button"
              className="demoBtn"
              style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'4px',padding:'12px 10px'}}
              onClick={() => launchInstantDemo('candidate')}
            >
              <b style={{fontSize:'13px',color:'#0f172a'}}>Demo Candidate</b>
              <small style={{fontSize:'11px',color:'#64748b'}}>Jobs & Assessments</small>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
