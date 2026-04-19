import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-3 rounded-lg transition-all duration-200 font-medium text-sm ${
      isActive
        ? 'bg-yellow-400 text-neutral-950 font-bold shadow-[0_0_12px_rgba(250,204,21,0.6)]'
        : 'text-neutral-400 hover:text-yellow-400 hover:bg-neutral-800'
    }`;

  return (
    <aside className="fixed top-0 left-0 h-screen w-56 bg-neutral-900 border-r border-neutral-800 flex flex-col py-8 px-4 z-50">
      {/* Logo */}
      <div className="mb-10">
        <div className="text-yellow-400 text-2xl font-black tracking-tight leading-none">
          🏎 FUTURE
        </div>
        <div className="text-white text-xl font-black tracking-widest uppercase">
          Champions
        </div>
        <div className="text-neutral-500 text-xs tracking-widest mt-1 uppercase">
          Young Driver Academy
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        <NavLink to="/" end className={linkClass}>
          <span>🏁</span> Garage
        </NavLink>
        <NavLink to="/create" className={linkClass}>
          <span>➕</span> Draft Driver
        </NavLink>
      </nav>

      {/* Footer */}
      <div className="mt-auto text-neutral-600 text-xs text-center">
        <div>Head Scout Dashboard</div>
        <div className="mt-1">v1.0</div>
      </div>
    </aside>
  );
}
