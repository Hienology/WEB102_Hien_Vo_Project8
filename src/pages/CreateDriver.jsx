import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { academies } from '../data/academies';

function hexToRgba(hex, alpha) {
  const normalized = hex.replace('#', '');
  const fullHex =
    normalized.length === 3
      ? normalized
          .split('')
          .map((char) => char + char)
          .join('')
      : normalized;

  const r = parseInt(fullHex.slice(0, 2), 16);
  const g = parseInt(fullHex.slice(2, 4), 16);
  const b = parseInt(fullHex.slice(4, 6), 16);

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function CreateDriver() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    age: '',
    experience_years: '',
    academy: academies[0].value,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    const age = parseInt(form.age, 10);
    const exp = parseInt(form.experience_years, 10);

    if (!form.name.trim()) {
      setError('Driver name is required.');
      return;
    }
    if (isNaN(age) || age < 15 || age > 25) {
      setError('Age must be between 15 and 25.');
      return;
    }
    if (isNaN(exp) || exp < 0 || exp > age - 14) {
      setError('Experience years must be a non-negative number reasonable for this driver\'s age.');
      return;
    }

    setSubmitting(true);
    const { error: dbError } = await supabase.from('drivers').insert([
      {
        name: form.name.trim(),
        age,
        experience_years: exp,
        academy: form.academy,
      },
    ]);
    setSubmitting(false);

    if (dbError) {
      setError(dbError.message);
    } else {
      navigate('/');
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b border-neutral-800 bg-neutral-900 px-8 py-10">
        <h1 className="text-4xl font-black tracking-tight text-white">
          Draft a <span className="text-yellow-400">Driver</span>
        </h1>
        <p className="mt-2 text-neutral-400 text-sm">
          Scout a new prodigy and add them to your roster.
        </p>
      </div>

      <div className="w-full px-8 py-10">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-6">
              {/* Name */}
              <div className="flex flex-col gap-1">
                <label className="text-xs text-neutral-400 uppercase tracking-widest font-semibold">
                  Driver Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Lucas Moretti"
                  className="bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-yellow-400 transition-colors"
                  required
                />
              </div>

              {/* Age */}
              <div className="flex flex-col gap-1">
                <label className="text-xs text-neutral-400 uppercase tracking-widest font-semibold">
                  Age <span className="normal-case text-neutral-600">(15 – 25)</span>
                </label>
                <input
                  type="number"
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  min={15}
                  max={25}
                  placeholder="e.g. 18"
                  className="bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-yellow-400 transition-colors"
                  required
                />
              </div>

              {/* Experience */}
              <div className="flex flex-col gap-1">
                <label className="text-xs text-neutral-400 uppercase tracking-widest font-semibold">
                  Years of Experience
                </label>
                <input
                  type="number"
                  name="experience_years"
                  value={form.experience_years}
                  onChange={handleChange}
                  min={0}
                  placeholder="e.g. 3"
                  className="bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-yellow-400 transition-colors"
                  required
                />
              </div>
            </div>

            {/* Academy Radio Buttons */}
            <div className="flex flex-col gap-3">
              <label className="text-xs text-neutral-400 uppercase tracking-widest font-semibold">
                Academy Affiliation
              </label>
              <div className="grid grid-cols-1 gap-2">
                {academies.map((acad) => {
                  const isSelected = form.academy === acad.value;

                  return (
                    <label
                      key={acad.value}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                        isSelected
                          ? `${acad.border} shadow-[0_10px_24px_rgba(0,0,0,0.35)]`
                          : 'border-neutral-700 bg-neutral-900/60 hover:border-neutral-500 hover:bg-neutral-800/70'
                      }`}
                      style={
                        isSelected
                          ? {
                              borderColor: acad.color,
                              backgroundImage: `linear-gradient(115deg, ${hexToRgba(acad.color, 0.42)} 0%, rgba(38, 38, 38, 0.92) 52%, rgba(15, 15, 15, 0.94) 100%)`,
                            }
                          : undefined
                      }
                    >
                      <input
                        type="radio"
                        name="academy"
                        value={acad.value}
                        checked={isSelected}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <span
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{
                          backgroundColor: isSelected ? acad.color : '#525252',
                        }}
                      />
                      <span className="text-sm font-medium text-white">{acad.value}</span>
                      {isSelected && (
                        <span className="ml-auto text-xs font-bold" style={{ color: acad.color }}>
                          ✓ Selected
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-900/40 border border-red-700 text-red-300 rounded-lg px-4 py-3 text-sm">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="self-center bg-yellow-400 text-neutral-950 font-black py-3 px-6 rounded-lg hover:bg-yellow-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-base tracking-wide shadow-[0_0_16px_rgba(250,204,21,0.4)] hover:shadow-[0_0_24px_rgba(250,204,21,0.6)]"
          >
            {submitting ? 'Drafting…' : '🏎 Draft Driver'}
          </button>
        </form>
      </div>
    </div>
  );
}
