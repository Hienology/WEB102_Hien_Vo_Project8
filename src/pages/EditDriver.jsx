import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { academies } from '../data/academies';

export default function EditDriver() {
  const { id } = useParams();
  const navigate = useNavigate();
  const driverId = Number(id);
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function fetchDriver() {
      if (!Number.isInteger(driverId)) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('drivers')
        .select('*')
        .eq('id', driverId)
        .single();
      if (error || !data) {
        setNotFound(true);
      } else {
        setForm({
          name: data.name,
          age: String(data.age),
          experience_years: String(data.experience_years),
          academy: data.academy,
        });
      }
      setLoading(false);
    }
    fetchDriver();
  }, [driverId]);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    if (!Number.isInteger(driverId)) {
      setError('Invalid driver id.');
      return;
    }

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
    if (isNaN(exp) || exp < 0) {
      setError('Experience years must be a non-negative number.');
      return;
    }

    setSubmitting(true);
    const { data: updatedDriver, error: dbError } = await supabase
      .from('drivers')
      .update({
        name: form.name.trim(),
        age,
        experience_years: exp,
        academy: form.academy,
      })
      .eq('id', driverId)
      .select('id')
      .maybeSingle();
    setSubmitting(false);

    if (dbError) {
      setError(dbError.message);
    } else if (!updatedDriver) {
      setError('No driver row was updated. Please refresh and try again.');
    } else {
      navigate(`/driver/${driverId}`);
    }
  }

  async function handleDelete() {
    if (!window.confirm(`Are you sure you want to release ${form.name}? This cannot be undone.`)) {
      return;
    }

    if (!Number.isInteger(driverId)) {
      setError('Invalid driver id.');
      return;
    }

    setDeleting(true);
    const { data: deletedDriver, error: dbError } = await supabase
      .from('drivers')
      .delete()
      .eq('id', driverId)
      .select('id')
      .maybeSingle();
    setDeleting(false);

    if (dbError) {
      setError(dbError.message);
    } else if (!deletedDriver) {
      setError('No driver row was deleted. Please refresh and try again.');
    } else {
      navigate('/');
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-neutral-500 text-lg">
        Loading driver data…
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="text-5xl">🏁</div>
        <h2 className="text-2xl font-bold text-neutral-300">Driver not found</h2>
        <Link to="/" className="text-yellow-400 hover:underline">← Back to Garage</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b border-neutral-800 bg-neutral-900 px-8 py-10">
        <Link to={`/driver/${id}`} className="text-xs text-neutral-500 hover:text-yellow-400 transition-colors mb-4 inline-block">
          ← Back to scouting report
        </Link>
        <h1 className="text-4xl font-black tracking-tight text-white">
          Edit <span className="text-yellow-400">{form.name}</span>
        </h1>
        <p className="mt-2 text-neutral-400 text-sm">
          Update this driver's scouting data or release them from your roster.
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
                {academies.map((acad) => (
                  <label
                    key={acad.value}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg border-2 cursor-pointer transition-all duration-150 ${
                      form.academy === acad.value
                        ? `${acad.border} bg-neutral-800`
                        : 'border-neutral-700 hover:border-neutral-500'
                    }`}
                  >
                    <input
                      type="radio"
                      name="academy"
                      value={acad.value}
                      checked={form.academy === acad.value}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <span
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{
                        backgroundColor: form.academy === acad.value ? acad.color : '#525252',
                      }}
                    />
                    <span className="text-sm font-medium text-white">{acad.value}</span>
                    {form.academy === acad.value && (
                      <span className="ml-auto text-xs font-bold" style={{ color: acad.color }}>
                        ✓ Selected
                      </span>
                    )}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-900/40 border border-red-700 text-red-300 rounded-lg px-4 py-3 text-sm">
              {error}
            </div>
          )}

          {/* Save / Release Buttons */}
          <div className="flex gap-4 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 bg-yellow-400 text-neutral-950 font-black py-3 px-6 rounded-lg hover:bg-yellow-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-base tracking-wide shadow-[0_0_16px_rgba(250,204,21,0.4)] hover:shadow-[0_0_24px_rgba(250,204,21,0.6)]"
            >
              {submitting ? 'Saving…' : '💾 Save Changes'}
            </button>

            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="flex-1 bg-neutral-800 border border-red-700 text-red-400 font-bold py-3 px-6 rounded-lg hover:bg-red-900/40 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              {deleting ? 'Releasing…' : '🚫 Release Driver'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
