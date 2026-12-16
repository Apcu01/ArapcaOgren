import { redirect } from 'next/navigation';
import AuthForm from '@/components/AuthForm';
import { getSessionUser } from '@/lib/auth';
import { googleEnabled } from '@/lib/google';
import { NOINDEX } from '@/lib/seo';

export const metadata = { title: 'Hesap aç', robots: NOINDEX };

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ hata?: string }> }) {
  if (await getSessionUser()) redirect('/hesap');
  const { hata } = await searchParams;
  return <AuthForm mode="register" google={googleEnabled()} error={hata} />;
}
