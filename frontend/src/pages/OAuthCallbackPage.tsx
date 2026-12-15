import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Spinner from '../components/ui/Spinner';
import { exchangeOAuthCodeApi } from '../services/authApi';
import { useAuthStore } from '../stores/authStore';
import type { OAuthProvider } from '../types/user';

function isOAuthProvider(value: string | undefined): value is OAuthProvider {
  return value === 'google' || value === 'microsoft';
}

export default function OAuthCallbackPage() {
  const { provider } = useParams<{ provider: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const completeTokenLogin = useAuthStore((s) => s.completeTokenLogin);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    const code = searchParams.get('code');

    async function completeOAuth() {
      if (!isOAuthProvider(provider)) {
        setError('Unsupported OAuth provider.');
        return;
      }
      if (!code) {
        setError('OAuth callback is missing a code.');
        return;
      }

      try {
        const tokens = await exchangeOAuthCodeApi(provider, code);
        if (cancelled) return;
        await completeTokenLogin(tokens);
        if (!cancelled) navigate('/dashboard', { replace: true });
      } catch {
        if (!cancelled) setError('OAuth sign-in failed. Please try again.');
      }
    }

    completeOAuth();

    return () => {
      cancelled = true;
    };
  }, [completeTokenLogin, navigate, provider, searchParams]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-orange-50 via-white to-sky-50 px-4">
      <Helmet>
        <title>Completing sign in — FetchHero</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <div className="w-full max-w-md rounded-2xl border border-gray-200/80 bg-white/90 p-8 text-center shadow-sm backdrop-blur-md">
        {error ? (
          <>
            <h1 className="text-2xl font-bold text-gray-900">Sign-in failed</h1>
            <p className="mt-3 text-sm text-gray-500">{error}</p>
            <Link to="/login" className="mt-6 inline-flex rounded-full bg-gradient-to-r from-orange-400 to-amber-400 px-6 py-3 text-sm font-semibold text-white">
              Back to sign in
            </Link>
          </>
        ) : (
          <>
            <Spinner size="lg" />
            <h1 className="mt-5 text-2xl font-bold text-gray-900">Completing sign in</h1>
            <p className="mt-3 text-sm text-gray-500">Hang tight while FetchHero opens your account portal.</p>
          </>
        )}
      </div>
    </div>
  );
}
