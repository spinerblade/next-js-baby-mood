import { getBabies } from '@/database/babies';
import {
  getAcceptedParentConnection,
  getParentConnectionRequests,
} from '@/database/parentConnection';
import { getUser } from '@/database/users';
import { getCookie } from '@/util/cookies';
import { redirect } from 'next/navigation';
import BabyForm from './BabyForm';
import OnboardingForm from './OnboardingForm';
import PartnerRequests from './PartnerRequests';
import ProfileForm from './ProfileForm';

export const metadata = {
  title: 'Onboarding',
  description: 'Setup your account and connection to your partner',
};

export default async function Onboarding() {
  const sessionToken = await getCookie('sessionToken');
  const user = !!sessionToken && (await getUser(sessionToken));

  if (!user) {
    redirect('/login?returnTo=/onboarding');
  }

  const connectionRequests = await getParentConnectionRequests(sessionToken);
  const acceptedConnection = await getAcceptedParentConnection(sessionToken);
  const babies = await getBabies(sessionToken);
  const isFirstSetup = babies.length === 0;

  return (
    <div className="flex flex-col gap-8 p-4">
      <h1 className="text-center pt-3">Setup your Account details</h1>

      {acceptedConnection ? (
        <BabyForm isFirstSetup={isFirstSetup} />
      ) : (
        <>
          <OnboardingForm />
          <PartnerRequests requests={connectionRequests} />
        </>
      )}
      <ProfileForm
        userId={user.id}
        firstName={user.firstName}
        lastName={user.lastName}
        birthDate={user.birthDate?.toISOString().slice(0, 10) ?? null}
        profilePictureUrl={user.profilePictureUrl}
      />
    </div>
  );
}
