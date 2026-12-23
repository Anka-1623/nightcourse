import type { Metadata } from 'next';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { PillLink, Reveal } from '@/components/motion';
import { Story } from '@/components/story';
import { Ticker } from '@/components/ticker';
import { TryOne } from '@/components/try-one';
import { LESSONS } from '@/content';
import { LESSON_COUNT } from '@/content/course';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const artOf = (id: number) => LESSONS[id - 1].steps[0].art ?? '';

export default function Home() {
  return (
    <>
      <Header page="home" />
      <main>
        <Story
          topics={[
            {
              tone: 'white',
              title: 'How blockchains work',
              text: 'Blocks, consensus, wallets and smart contracts, from zero.',
              art: artOf(7),
            },
            {
              tone: '',
              title: 'Zero-knowledge proofs',
              text: 'Prove a fact and keep the reason private.',
              art: artOf(12),
            },
            {
              tone: 'blue',
              title: 'NIGHT and DUST',
              text: 'What you hold, and what pays the fees.',
              art: artOf(22),
            },
          ]}
        />
        <TryOne />
        <section className="close">
          <Ticker />
          <Reveal>
            <h2>{LESSON_COUNT} lessons to midnight.</h2>
            <p>Each one moves the clock an hour. The final exam is at 00:00.</p>
            <PillLink href="/course">See the course</PillLink>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
