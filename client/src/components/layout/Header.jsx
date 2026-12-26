import { useFilterTasks } from '../../hooks/useFilterTasks.js';

export default function Header({ theme, setTheme }) {
  const { day } = useFilterTasks();
  const dark = theme === 'dark';
  const date = new Date(day).toLocaleDateString('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  });
  return (
    <header className="topbar">
      <nav className="workspace d-flex align-items-center gap-3">
        <a className="brand" href="#dashboard">
          <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
            <rect width="34" height="34" rx="10" fill="#24def4"/>
            <path d="M7 17l6 6L26 10M19 23l7-7" fill="none" stroke="#06161d" strokeWidth="3" strokeLinecap="round"/>
          </svg>
          TaskFlow
        </a>
        <a className="nav-tasks" href="#tasks">My tasks</a>
        <time className="ms-auto" dateTime={day}>{date}</time>
        <button className="theme-switch" aria-label={dark ? 'Use light theme' : 'Use dark theme'}
          onClick={() => setTheme(dark ? 'light' : 'dark')}>
          {dark ? <>&#9788;</> : <>&#9790;</>}
        </button>
      </nav>
    </header>
  );
}
