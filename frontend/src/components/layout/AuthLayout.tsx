import { Link, Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-orange-50 via-white to-sky-50 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center justify-center gap-2">
            <img src={`${import.meta.env.BASE_URL}logo.png`} alt="FetchHero — local-first AI document assistant" className="h-12 w-12 object-contain" />
            <span className="text-3xl font-bold" style={{ color: '#1e2840', fontFamily: "'Albert Sans', sans-serif" }}>
              FetchHero
            </span>
          </Link>
          <p className="mt-2 text-gray-500">Account portal for metered cloud inference</p>
        </div>
        <div className="rounded-2xl border border-gray-200/80 bg-white/90 p-8 shadow-sm backdrop-blur-md">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
