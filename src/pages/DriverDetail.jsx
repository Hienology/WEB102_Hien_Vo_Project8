import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { getAcademy } from '../data/academies';

function calcPotential(driver) {
  return Math.min(95, Math.round(driver.experience_years * 12 + (driver.age < 20 ? 18 : 0)));
}

function potentialComment(pct) {
  if (pct >= 85) return '🔥 Elite prospect — potential champion material!';
  if (pct >= 70) return '⚡ Strong contender with serious upside.';
  if (pct >= 55) return '🟡 Promising talent, needs seasoning.';
  return '🔵 Early-career driver — big potential still to unlock.';
}

export default function DriverDetail() {
  const { id } = useParams();
  const [driver, setDriver] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function fetchDriver() {
      const { data, error } = await supabase
        .from('drivers')
        .select('*')
        .eq('id', id)
        .single();
      if (error || !data) {
        setNotFound(true);
      } else {
        setDriver(data);
      }
      setLoading(false);
    }
    fetchDriver();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-neutral-500 text-lg">
        Loading scouting report…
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

  const acad = getAcademy(driver.academy);
  const potential = calcPotential(driver);
  const comment = potentialComment(potential);
  const createdDate = new Date(driver.created_at).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div
        className={`border-b border-neutral-800 bg-neutral-900 px-8 py-10 border-l-4`}
        style={{ borderLeftColor: acad.color }}
      >
        <Link to="/" className="text-xs text-neutral-500 hover:text-yellow-400 transition-colors mb-4 inline-block">
          ← Back to Garage
        </Link>
        <div className="flex items-center gap-5">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-3xl font-black text-white flex-shrink-0"
            style={{ backgroundColor: acad.color }}
          >
            {driver.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-4xl font-black tracking-tight text-white">{driver.name}</h1>
            <p className="text-sm mt-1 font-semibold" style={{ color: acad.color }}>
              {driver.academy}
            </p>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="px-8 py-8 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl">
        {/* Scouting Data */}
        <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-6">
          <h2 className="text-xs text-neutral-500 uppercase tracking-widest font-semibold mb-4">
            Scouting Data
          </h2>
          <div className="flex flex-col gap-4">
            <StatRow label="Age" value={`${driver.age} years old`} />
            <StatRow label="Experience" value={`${driver.experience_years} year${driver.experience_years !== 1 ? 's' : ''}`} />
            <StatRow label="Academy" value={driver.academy} valueStyle={{ color: acad.color }} />
            <StatRow label="Drafted On" value={createdDate} />
          </div>
        </div>

        {/* Championship Potential */}
        <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-6">
          <h2 className="text-xs text-neutral-500 uppercase tracking-widest font-semibold mb-4">
            Championship Potential
          </h2>
          <div className="flex flex-col gap-4">
            <div>
              <div className="text-5xl font-black text-yellow-400">{potential}%</div>
              <div className="mt-2 text-sm text-neutral-400">{comment}</div>
            </div>
            {/* Progress bar */}
            <div className="h-3 bg-neutral-800 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${potential}%`,
                  backgroundColor: acad.color,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-8 pb-10 flex gap-4">
        <Link
          to={`/edit/${driver.id}`}
          className="bg-yellow-400 text-neutral-950 font-bold px-6 py-3 rounded-lg hover:bg-yellow-300 transition-colors text-sm shadow-[0_0_12px_rgba(250,204,21,0.4)]"
        >
          ✏️ Edit Driver
        </Link>
        <Link
          to="/"
          className="bg-neutral-800 text-neutral-300 font-bold px-6 py-3 rounded-lg hover:bg-neutral-700 transition-colors text-sm"
        >
          ← Back to Garage
        </Link>
      </div>
    </div>
  );
}

function StatRow({ label, value, valueStyle }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-neutral-800 last:border-0">
      <span className="text-xs text-neutral-500 uppercase tracking-wider">{label}</span>
      <span className="text-sm font-semibold text-white" style={valueStyle}>{value}</span>
    </div>
  );
}
