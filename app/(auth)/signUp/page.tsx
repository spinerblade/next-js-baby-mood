import { getValidSession } from '@/database/sessions';
import { getCookie } from '@/util/cookies';
import { redirect } from 'next/navigation';
import styles from '../auth.module.scss';
import { SignUpForm } from './SignUpForm';
import SignUpHero from './SignUpHero';

export const metadata = {
  title: 'Sign Up',
  description: 'Create a new account at BabyMood',
};

export default async function SignUpPage(props: PageProps<'/signUp'>) {
  const sessionToken = await getCookie('sessionToken');
  const session = !!sessionToken && (await getValidSession(sessionToken));

  if (session) {
    redirect('/dashboard');
  }

  const searchParams = await props.searchParams;
  return (
    <>
      <h1 className={styles.title}>babyMood</h1>
      <div className={styles.gridContainer}>
        <SignUpHero />
        <SignUpForm returnTo={searchParams.returnTo} />
      </div>
    </>
  );
}
