'use client';

import { useEffect, useRef, useState } from 'react';
import { useDict } from './lang';

/** On a phone the course is a dozen screens long. This row stays at the top and leads to each part. */
export function Jump({ sections }: { sections: [id: string, name: string][] }) {
  const { sections: label } = useDict().course;
  const bar = useRef<HTMLElement>(null);
  const [at, setAt] = useState('');
  const ids = sections.map(([id]) => id).join();

  /* the part that crosses the upper part of the screen is the current one */
  useEffect(() => {
    const seen = new IntersectionObserver(
      (list) => list.forEach((x) => x.isIntersecting && setAt(x.target.id)),
      { rootMargin: '-25% 0px -74% 0px' },
    );
    for (const id of ids.split(',')) {
      const part = document.getElementById(id);
      if (part) seen.observe(part);
    }
    return () => seen.disconnect();
  }, [ids]);

  useEffect(() => {
    const link = bar.current?.querySelector<HTMLElement>('[aria-current]');
    if (link) bar.current!.scrollTo({ left: link.offsetLeft - 20, behavior: 'smooth' });
  }, [at]);

  return (
    <nav className="jump" aria-label={label} ref={bar}>
      {sections.map(([id, name]) => (
        <a key={id} href={`#${id}`} aria-current={id === at ? 'true' : undefined}>
          {name}
        </a>
      ))}
    </nav>
  );
}
