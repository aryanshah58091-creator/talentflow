import React, { useEffect, useState } from 'react';
import { api, unwrapList } from '../../api';

export default function CreateJob({ onDone }) {
  const [skills, setSkills] = useState([]);
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [err, setErr] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [f, setF] = useState({
    title: 'Senior Python Developer',
    company_name: '',
    description: 'Build reliable backend services and APIs.',
    requirements: 'Django, REST APIs, PostgreSQL, Git',
    location: 'Chennai, India',
    employment_type: 'full_time',
    workplace: 'hybrid',
    experience_level: '2+ years',
    status: 'published'
  });

  useEffect(() => {
    let active = true;
    api('/jobs/skills/')
      .then(data => {
        if (active) setSkills(unwrapList(data));
      })
      .catch(e => {
        if (active) setErr(e.message || 'Failed to load skills.');
      });
    return () => { active = false; };
  }, []);

  const toggleSkill = (id) => {
    setSelectedSkills(prev =>
      prev.includes(id)
        ? prev.filter(skillId => skillId !== id)
        : [...prev, id]
    );
  };

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    setSubmitting(true);

    try {
      await api('/jobs/', {
        method: 'POST',
        body: JSON.stringify({
          ...f,
          skill_ids: selectedSkills
        })
      });

      onDone();
    } catch (e) {
      setErr(e.message || 'Failed to publish job.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card formCard">
      <h3>Create a new role</h3>

      {err && <div className="alert alertError" style={{ marginBottom: '14px' }}><span>{err}</span></div>}

      <form onSubmit={submit}>
        <div className="formRow">
          <input
            placeholder="Job title (e.g. Senior Backend Engineer)"
            value={f.title}
            onChange={e=>
              setF({...f,title:e.target.value})
            }
            required
            style={{flex:1.2}}
          />

          <input
            placeholder="Hiring Company (e.g. Acme Corp / Your Org)"
            value={f.company_name}
            onChange={e=>
              setF({...f,company_name:e.target.value})
            }
            style={{flex:1}}
          />
        </div>

        <textarea
          placeholder="Description"
          value={f.description}
          onChange={e=>
            setF({...f,description:e.target.value})
          }
        />

        <textarea
          placeholder="Requirements"
          value={f.requirements}
          onChange={e=>
            setF({...f,requirements:e.target.value})
          }
        />

        <div className="formRow">
          <input
            placeholder="Location"
            value={f.location}
            onChange={e=>
              setF({...f,location:e.target.value})
            }
          />

          <select
            value={f.workplace}
            onChange={e=>
              setF({...f,workplace:e.target.value})
            }
          >
            <option value="remote">Remote</option>
            <option value="hybrid">Hybrid</option>
            <option value="onsite">On-site</option>
          </select>
        </div>

        <div className="skillSection">
          <label>Skills</label>

          <div className="skillOptions">
            {skills.map(skill=>(
              <button
                type="button"
                key={skill.id}
                className={
                  selectedSkills.includes(skill.id)
                    ?'skill selected'
                    :'skill'
                }
                onClick={()=>toggleSkill(skill.id)}
              >
                {skill.name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <button type="submit" className="primary" disabled={submitting}>
            {submitting ? 'Publishing...' : 'Publish job'}
          </button>
        </div>
      </form>
    </div>
  );
}

