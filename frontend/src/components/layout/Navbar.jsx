import { NavLink } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ListChecks, LayoutDashboard, Sun, Moon } from 'lucide-react';
import { toggleTheme } from '../../store/themeSlice';

const navLinkClass = ({ isActive }) =>
  `flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-brand-soft text-brand' : 'text-ink-soft hover:bg-canvas'
  }`;

export default function Navbar() {
  const dispatch = useDispatch();
  const themeMode = useSelector((state) => state.theme.mode);

  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand font-display text-sm font-bold text-white">
            T
          </span>
          <span className="font-display text-base font-semibold text-ink">Team Task Portal</span>
        </div>

        <nav className="flex items-center gap-1">
          <NavLink to="/" end className={navLinkClass}>
            <ListChecks size={16} />
            <span className="hidden sm:inline">Tasks</span>
          </NavLink>
          <NavLink to="/dashboard" className={navLinkClass}>
            <LayoutDashboard size={16} />
            <span className="hidden sm:inline">Dashboard</span>
          </NavLink>
          <button
            onClick={() => dispatch(toggleTheme())}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-soft hover:bg-canvas transition-colors duration-150 ml-1"
            aria-label="Toggle theme"
          >
            {themeMode === 'dark' ? <Sun size={18} className="text-warning" /> : <Moon size={18} />}
          </button>
        </nav>
      </div>
    </header>
  );
}

