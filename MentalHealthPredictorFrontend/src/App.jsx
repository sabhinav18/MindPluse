import { useState } from 'react';
import {
  Brain,
  User,
  Globe2,
  GraduationCap,
  Smartphone,
  Target,
  Timer,
  MousePointerClick,
  BookOpen,
  Activity,
  Moon,
  Gauge,
  Loader2,
  Sparkles,
  AlertCircle,
  RotateCcw
} from 'lucide-react';
import Particles from './components/Particles/Particles.jsx';
import { FieldShell, TextInput, SelectInput, SliderInput } from './components/ui/FormControls.jsx';
import ScoreGauge from './components/ScoreGauge.jsx';

const API_BASE = 'https://mindpluse-kf2n.onrender.com';

const GENDER_OPTIONS = ['Male', 'Female'];
const ACADEMIC_OPTIONS = ['Undergraduate', 'Graduate', 'High School'];
const PLATFORM_OPTIONS = [
  'Facebook',
  'LinkedIn',
  'Instagram',
  'Snapchat',
  'Twitter',
  'YouTube',
  'TikTok',
  'LINE',
  'KakaoTalk',
  'VKontakte',
  'WhatsApp',
  'WeChat'
];
const PURPOSE_OPTIONS = ['Networking', 'Education', 'Entertainment', 'News'];
const STRESS_OPTIONS = ['Low', 'Medium', 'High', 'Very High'];
const COUNTRY_SUGGESTIONS = [
  'India',
  'USA',
  'Canada',
  'Australia',
  'UK',
  'Germany',
  'Mexico',
  'Turkey',
  'France',
  'Other'
];

const initialForm = {
  age: '',
  gender: '',
  country: '',
  academic_level: '',
  most_used_platform: '',
  purpose_of_use: '',
  avg_daily_usage_hours: 0,
  daily_unlocks: '',
  study_hours: 0,
  physical_activity_hours: 0,
  sleep_hours_per_night: 0,
  stress_level: ''
};

export default function App() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const setField = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  // async function handleSubmit(e) {
  //   e.preventDefault();
  //   setStatus('loading');
  //   setErrorMsg('');
  //   try {
  //     const res = await fetch(`${API_BASE}/predict`, {
  //       method: 'POST',
  //       headers: { 'Content-Type': 'application/json' },
  //       body: JSON.stringify(form)
  //     });

  //     if (!res.ok) {
  //       const detail = await res.json().catch(() => null);
  //       throw new Error(detail?.detail ? JSON.stringify(detail.detail) : `Request failed (${res.status})`);
  //     }

  //     const data = await res.json();
  //     setResult(data.predicted_mental_health_score);
  //     setStatus('success');
  //   } catch (err) {
  //     setErrorMsg(
  //       err.message?.includes('Failed to fetch')
  //         ? 'Could not reach the API. Make sure your FastAPI server is running on http://127.0.0.1:8000.'
  //         : err.message
  //     );
  //     setStatus('error');
  //   }
  // }

  async function handleSubmit(e) {
    e.preventDefault();

    const emptyField = findEmptyField();

    if (emptyField) {
      setStatus('error');
      setErrorMsg(`Please fill in the ${emptyField.replaceAll('_', ' ')} field.`);
      return;
    }

    // Extra validation for gender
    if (!['Male', 'Female'].includes(form.gender)) {
      setStatus('error');
      setErrorMsg('Please select either Male or Female.');
      return;
    }

    setStatus('loading');
    setErrorMsg('');

    try {
      const payload = {
        ...form,
        gender: form.gender.trim(),
      };

      const res = await fetch(`${API_BASE}/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data?.detail
            ? JSON.stringify(data.detail)
            : `Request failed (${res.status})`
        );
      }

      setResult(data.predicted_mental_health_score);
      setStatus('success');

    } catch (err) {
      setErrorMsg(
        err.message?.includes('Failed to fetch')
          ? 'Could not reach the prediction API.'
          : err.message
      );

      setStatus('error');
    }
  }

  function handleReset() {
    setForm(initialForm);
    setResult(null);
    setStatus('idle');
    setErrorMsg('');
  }

  return (
    <div className="relative min-h-screen bg-void font-body">
      {/* Ambient particle field */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[640px] overflow-hidden">
        <div className="absolute inset-0" style={{ width: '100%', height: '640px', position: 'relative' }}>
          <Particles
            particleColors={['#ffffff']}
            particleCount={200}
            particleSpread={10}
            speed={0.1}
            particleBaseSize={100}
            moveParticlesOnHover={true}
            alphaParticles={false}
            disableRotation={false}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-void" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-10 sm:px-10">
        {/* Nav */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet to-teal shadow-glow">
              <Brain size={18} className="text-void" />
            </div>
            <span className="font-display text-lg font-semibold tracking-tight text-ink">MindPulse</span>
          </div>
          <span className="hidden rounded-full border border-panel-border px-3 py-1 text-xs text-muted sm:block">
            Student wellbeing · ML powered
          </span>
        </header>

        {/* Hero */}
        <section className="mt-16 max-w-2xl animate-fadeUp">
          <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-violet/30 bg-violet/10 px-3 py-1 text-xs font-medium text-violet-soft">
            <Sparkles size={12} />
            Predictive mental health screening
          </div>
          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
            How's your screen time really treating your mind?
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Tell us about your habits, screen time, and study routine. Our model estimates a mental health
            score from patterns learned across thousands of students.
          </p>
        </section>

        {/* Main grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Form card */}
          <form
            onSubmit={handleSubmit}
            className="animate-fadeUp rounded-3xl border border-panel-border bg-panel p-6 backdrop-blur-xl sm:p-8"
            style={{ animationDelay: '80ms' }}
          >
            <h2 className="font-display text-xl font-semibold text-ink">Your profile</h2>
            <p className="mt-1 text-sm text-muted">All fields are required for an accurate prediction.</p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <FieldShell label="Age" icon={User}>
                <TextInput
                  type="number"
                  min={10}
                  max={100}
                  value={form.age}
                  onChange={v => setField('age', v)}
                  placeholder="e.g. 21"
                />
              </FieldShell>

              <FieldShell label="Gender" icon={User}>
                <SelectInput value={form.gender} onChange={v => setField('gender', v)} options={GENDER_OPTIONS} />
              </FieldShell>

              <FieldShell label="Country" icon={Globe2}>
                <TextInput
                  value={form.country}
                  onChange={v => setField('country', v)}
                  placeholder="India"
                  list="country-suggestions"
                />
                <datalist id="country-suggestions">
                  {COUNTRY_SUGGESTIONS.map(c => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </FieldShell>

              <FieldShell label="Academic level" icon={GraduationCap}>
                <SelectInput
                  value={form.academic_level}
                  onChange={v => setField('academic_level', v)}
                  options={ACADEMIC_OPTIONS}
                />
              </FieldShell>

              <FieldShell label="Most used platform" icon={Smartphone}>
                <SelectInput
                  value={form.most_used_platform}
                  onChange={v => setField('most_used_platform', v)}
                  options={PLATFORM_OPTIONS}
                />
              </FieldShell>

              <FieldShell label="Primary purpose of use" icon={Target}>
                <SelectInput
                  value={form.purpose_of_use}
                  onChange={v => setField('purpose_of_use', v)}
                  options={PURPOSE_OPTIONS}
                />
              </FieldShell>

              <FieldShell label="Daily unlocks" icon={MousePointerClick} hint="times / day">
                <TextInput
                  type="number"
                  min={0}
                  value={form.daily_unlocks}
                  onChange={v => setField('daily_unlocks', v)}
                  placeholder="60"
                />
              </FieldShell>

              <FieldShell label="Stress level" icon={Gauge}>
                <SelectInput
                  value={form.stress_level}
                  onChange={v => setField('stress_level', v)}
                  options={STRESS_OPTIONS}
                />
              </FieldShell>
            </div>

            {/* Sliders section */}
            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-panel-border pt-6 sm:grid-cols-2">
              <FieldShell label="Avg. daily social media usage" icon={Timer}>
                <SliderInput
                  min={0}
                  max={24}
                  step={0.5}
                  value={form.avg_daily_usage_hours}
                  onChange={v => setField('avg_daily_usage_hours', v)}
                />
              </FieldShell>

              <FieldShell label="Study hours" icon={BookOpen}>
                <SliderInput
                  min={0}
                  max={24}
                  step={0.5}
                  value={form.study_hours}
                  onChange={v => setField('study_hours', v)}
                />
              </FieldShell>

              <FieldShell label="Physical activity" icon={Activity}>
                <SliderInput
                  min={0}
                  max={24}
                  step={0.5}
                  value={form.physical_activity_hours}
                  onChange={v => setField('physical_activity_hours', v)}
                />
              </FieldShell>

              <FieldShell label="Sleep per night" icon={Moon}>
                <SliderInput
                  min={0}
                  max={24}
                  step={0.5}
                  value={form.sleep_hours_per_night}
                  onChange={v => setField('sleep_hours_per_night', v)}
                />
              </FieldShell>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet to-teal px-6 py-3.5 font-display text-[15px] font-semibold text-void transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 sm:flex-none"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Analyzing…
                  </>
                ) : (
                  <>
                    <Brain size={18} />
                    Predict my score
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-xl border border-panel-border px-4 py-3.5 text-sm text-muted transition-colors hover:border-white/20 hover:text-ink"
              >
                <RotateCcw size={15} />
                Reset
              </button>
            </div>
          </form>

          {/* Result panel */}
          <div
            className="animate-fadeUp rounded-3xl border border-panel-border bg-panel p-6 backdrop-blur-xl sm:p-8 lg:sticky lg:top-10 lg:h-fit"
            style={{ animationDelay: '160ms' }}
          >
            <h2 className="font-display text-xl font-semibold text-ink">Prediction</h2>
            <p className="mt-1 text-sm text-muted">Your estimated mental health score appears here.</p>

            <div className="mt-8 flex min-h-[300px] flex-col items-center justify-center">
              {status === 'idle' && (
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-panel-border bg-white/[0.03]">
                    <Gauge size={26} className="text-muted" />
                  </div>
                  <p className="max-w-[220px] text-sm text-muted">
                    Fill in the form and hit <span className="text-ink">Predict my score</span> to see your results.
                  </p>
                </div>
              )}

              {status === 'loading' && (
                <div className="flex flex-col items-center gap-4">
                  <div className="relative h-20 w-20">
                    <div className="absolute inset-0 animate-ping rounded-full bg-violet/20" />
                    <div className="absolute inset-2 flex items-center justify-center rounded-full border border-violet/40 bg-violet/10">
                      <Loader2 size={26} className="animate-spin text-violet-soft" />
                    </div>
                  </div>
                  <p className="animate-pulseSoft text-sm text-muted">Running the model…</p>
                </div>
              )}

              {status === 'error' && (
                <div className="flex flex-col items-center gap-3 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-coral/40 bg-coral/10">
                    <AlertCircle size={24} className="text-coral" />
                  </div>
                  <p className="max-w-[260px] text-sm text-coral/90">{errorMsg}</p>
                  <button
                    onClick={handleSubmit}
                    className="mt-1 rounded-lg border border-panel-border px-4 py-2 text-xs text-muted hover:text-ink"
                  >
                    Try again
                  </button>
                </div>
              )}

              {status === 'success' && (
                <div className="w-full animate-fadeUp">
                  <ScoreGauge score={result} />
                  <div className="mt-6 rounded-xl border border-panel-border bg-white/[0.02] p-4 text-center text-xs leading-relaxed text-muted">
                    This is a statistical estimate, not a clinical diagnosis. If you're struggling, please
                    reach out to a counselor or a mental health professional.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <footer className="mt-16 text-center text-xs text-muted/60">
          Connects to your FastAPI backend at <span className="text-muted">{API_BASE}</span>
        </footer>
      </div>
    </div>
  );
}
