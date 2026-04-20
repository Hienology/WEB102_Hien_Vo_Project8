import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { getAcademy } from '../data/academies';

export default function Garage() {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDrivers() {
      const { data, error } = await supabase
        .from('drivers')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error) setDrivers(data || []);
      setLoading(false);
    }
    fetchDrivers();
  }, []);

  // Summary statistics
  const avgAge =
    drivers.length > 0
      ? (drivers.reduce((sum, d) => sum + d.age, 0) / drivers.length).toFixed(1)
      : null;

  const academyStats = drivers.reduce((acc, d) => {
    acc[d.academy] = (acc[d.academy] || 0) + 1;
    return acc;
  }, {});

  const academyBreakdown = Object.entries(academyStats);
  const summaryColumns = Math.min(7, academyBreakdown.length + 1);

  return (
    <div className="min-h-screen">
      {/* Hero Header */}
      <div className="border-b border-neutral-800 bg-neutral-900 px-8 py-10">
        <h1 className="text-4xl font-black tracking-tight text-white">
          Your <span className="text-yellow-400">Garage</span>
        </h1>
        <p className="mt-2 text-neutral-400 text-sm">
          {drivers.length} driver{drivers.length !== 1 ? 's' : ''} on your roster · Sorted by most recently drafted
        </p>
      </div>

      {/* Summary Statistics */}
      {drivers.length > 0 && (
        <div className="px-8 py-6 bg-neutral-900 border-b border-neutral-800">
          <h2 className="text-xs text-neutral-500 uppercase tracking-widest mb-4 font-semibold">
            Roster Analytics
          </h2>
            <div
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:[grid-template-columns:repeat(var(--summary-cols),minmax(0,1fr))]"
              style={{ '--summary-cols': summaryColumns }}
            >
            {/* Average Age */}
              <div className="min-w-0 bg-neutral-800 rounded-xl px-6 py-4 border border-neutral-700">
              <div className="text-3xl font-black text-yellow-400">{avgAge}</div>
              <div className="text-xs text-neutral-400 mt-1 uppercase tracking-wider">Avg Age</div>
            </div>

            {/* Academy breakdown */}
              {academyBreakdown.map(([academy, count]) => {
              const acad = getAcademy(academy);
              const pct = ((count / drivers.length) * 100).toFixed(0);
              return (
                <div
                  key={academy}
                    className={`min-w-0 bg-neutral-800 rounded-xl px-6 py-4 border ${acad.border}`}
                >
                  <div className="text-3xl font-black" style={{ color: acad.color }}>
                    {pct}%
                  </div>
                    <div className="text-xs text-neutral-400 mt-1 leading-tight">
                    {academy}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Driver Grid */}
      <div className="px-8 py-8">
        {loading ? (
          <div className="text-neutral-500 text-center py-20 text-lg">
            Loading roster…
          </div>
        ) : drivers.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🏁</div>
            <h2 className="text-2xl font-bold text-neutral-400 mb-2">Garage is empty</h2>
            <p className="text-neutral-600 mb-6">
              No drivers yet. Start scouting to build your roster.
            </p>
            <Link
              to="/create"
              className="inline-block bg-yellow-400 text-neutral-950 font-bold px-6 py-3 rounded-lg hover:bg-yellow-300 transition-colors"
            >
              Draft Your First Driver
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {drivers.map((driver) => {
              const acad = getAcademy(driver.academy);
              return (
                <Link
                  key={driver.id}
                  to={`/driver/${driver.id}`}
                  className={`group bg-neutral-900 border-2 ${acad.border} rounded-2xl p-5 flex flex-col gap-3 transition-all duration-200 hover:scale-[1.03] hover:shadow-lg hover:${acad.glow}`}
                >
                  {/* Driver Number placeholder */}
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-black text-white mb-1"
                    style={{ backgroundColor: acad.color }}
                  >
                    {driver.name.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white leading-tight group-hover:text-yellow-400 transition-colors">
                      {driver.name}
                    </h3>
                    <p className="text-xs text-neutral-500 mt-0.5">{driver.academy}</p>
                  </div>

                  <div className="flex gap-4 text-sm mt-auto">
                    <div>
                      <div className="text-neutral-500 text-xs uppercase tracking-wider">Age</div>
                      <div className="font-bold text-white">{driver.age}</div>
                    </div>
                    <div>
                      <div className="text-neutral-500 text-xs uppercase tracking-wider">Exp.</div>
                      <div className="font-bold text-white">{driver.experience_years} yr{driver.experience_years !== 1 ? 's' : ''}</div>
                    </div>
                  </div>

                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-xs text-neutral-600">View scouting report →</span>
                    <Link
                      to={`/edit/${driver.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs bg-neutral-800 hover:bg-yellow-400 hover:text-neutral-950 text-neutral-400 px-3 py-1 rounded-md transition-colors font-medium"
                    >
                      Edit
                    </Link>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
