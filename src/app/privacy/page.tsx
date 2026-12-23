import type { Metadata } from 'next';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { ACCOUNTS, EMAIL_SENDING, REPO_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'What this site stores and how to delete it.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <>
      <Header page="course" />
      <main>
        <section className="panel">
          <h1>Privacy</h1>
          <h2>Without an account</h2>
          <p>
            Lessons, XP, streak and DUST are saved in your browser and nowhere else. There are no
            ads and no analytics. The site runs on Vercel, which handles your requests and sees your
            IP address like any web host. “Reset my progress” on the course page erases what is
            saved.
          </p>
          {ACCOUNTS && (
            <>
              <h2>With an account</h2>
              <p>
                You sign in through Discord or GitHub. They pass on your account id, name, picture
                and email address, and our database at Supabase keeps them as part of the sign-in.
                We never show them to anyone.
              </p>
              <p>
                You can also use an email address and a password. Supabase stores the password only
                as a hash, so we can’t read it.{' '}
                {EMAIL_SENDING
                  ? 'We email you to confirm the address or to reset the password, and for nothing else.'
                  : 'We never send you email, which also means we can’t reset a forgotten password.'}
              </p>
              <p>
                We also store your progress, and the league name you choose. That name, your XP and
                your place are public. If you don’t choose a name, you aren’t listed.
              </p>
              <h2>Deleting it</h2>
              <p>
                “Delete my account” on the account page removes your sign-in, email address,
                progress, league name and place in the league right away, and clears this browser
                too. Another device keeps its own copy until you reset it there.
              </p>
            </>
          )}
          <h2>Questions</h2>
          <p>
            Open an issue <a href={`${REPO_URL}/issues`}>on GitHub</a>. Issues are public, so leave
            personal details out.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
