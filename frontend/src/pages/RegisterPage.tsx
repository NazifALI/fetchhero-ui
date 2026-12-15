import { Helmet } from 'react-helmet-async';
import RegisterForm from '../components/auth/RegisterForm';
import OAuthButtons from '../components/auth/OAuthButtons';

export default function RegisterPage() {
  return (
    <>
      <Helmet>
        <title>Create account — FetchHero Account Portal</title>
        <meta name="description" content="Create a FetchHero account for signed-in, metered cloud inference with the local-first Mac app." />
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <RegisterForm />
      <OAuthButtons />
    </>
  );
}
