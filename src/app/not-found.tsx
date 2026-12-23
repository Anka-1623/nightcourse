import { Header } from '@/components/header';
import { PillLink } from '@/components/motion';
import { bigTime } from '@/lib/ascii';

export default function NotFound() {
  return (
    <>
      <Header page="home" />
      <main className="missing">
        <pre aria-hidden="true">{bigTime('404')}</pre>
        <h1>There’s no lesson at this hour.</h1>
        <PillLink href="/course">See the course</PillLink>
      </main>
    </>
  );
}
