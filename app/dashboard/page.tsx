import { getCurrentUser } from '@/lib/get_current_user';
import { redirect } from 'next/navigation'; import DashboardClient from './DashboardClient';
;

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/login');

  return <DashboardClient />

}
