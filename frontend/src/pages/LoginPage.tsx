import { Helmet } from 'react-helmet-async';
import LoginForm from '../components/auth/LoginForm';
import OAuthButtons from '../components/auth/OAuthButtons';

export default function LoginPage() {
  return (
    <>
      <Helmet>
        <title>Sign in — FetchHero Account Portal</title>
        <meta name="description" content="Sign in to the FetchHero account portal to view profile, inference usage, quota, and billing groundwork." />
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <LoginForm />
      <OAuthButtons />
    </>
  );
}
