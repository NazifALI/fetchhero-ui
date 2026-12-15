import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import MacDownloadLink from '../ui/MacDownloadLink';
import { macDownloadUrl } from '../../config/macDownload';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const navItems = [
  {
    to: '/dashboard',
    label: 'Account portal',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h4.5c.621 0 1.125.504 1.125 1.125v6.75C9.75 20.496 9.246 21 8.625 21h-4.5A1.125 1.125 0 0 1 3 19.875v-6.75ZM14.25 4.125C14.25 3.504 14.754 3 15.375 3h4.5C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125V4.125ZM3 4.125C3 3.504 3.504 3 4.125 3h4.5C9.246 3 9.75 3.504 9.75 4.125v3.75C9.75 8.496 9.246 9 8.625 9h-4.5A1.125 1.125 0 0 1 3 7.875v-3.75Z" />
      </svg>
    ),
  },
];

export default function Sidebar({ open, onClose }: SidebarProps) {
  const { user, logout } = useAuth();

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : '?';

  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={onClose} />}

      <aside className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-navy-900 transition-transform duration-300 md:static md:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-16 items-center justify-between px-5">
          <div className="flex items-center gap-2.5">
            <img src={`${import.meta.env.BASE_URL}logo.png`} alt="FetchHero" className="h-10 w-10 object-contain" />
            <span className="text-lg font-bold text-white" style={{ fontFamily: "'Albert Sans', sans-serif" }}>
              FetchHero
            </span>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-1.5 text-navy-400 hover:bg-navy-800 hover:text-white md:hidden" aria-label="Close navigation">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-4 pb-2 pt-4">
          <MacDownloadLink className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-400 to-amber-400 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-400/20 transition-all hover:brightness-110 hover:shadow-orange-400/40" />
          <p className="mt-2 text-center text-xs text-navy-400">{macDownloadUrl() ? 'Apple silicon - macOS 14+' : 'Join the Mac waitlist'}</p>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive ? 'bg-orange-400/10 text-orange-400' : 'text-navy-300 hover:bg-navy-800 hover:text-white'
                }`
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-navy-800 p-4">
          <div className="flex items-center gap-3">
            {user?.avatarUrl ? (
              <img src={user.avatarUrl} alt="" className="h-9 w-9 rounded-full object-cover ring-2 ring-navy-700" />
            ) : (
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-amber-400 text-xs font-bold text-white">
                {initials}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">{user?.name || 'User'}</p>
              <p className="truncate text-xs text-navy-400">{user?.email || ''}</p>
            </div>
            <button type="button" onClick={logout} className="rounded-lg p-1.5 text-navy-400 transition-colors hover:bg-navy-800 hover:text-red-400" title="Sign out">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6A2.25 2.25 0 0 0 5.25 5.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
              </svg>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
