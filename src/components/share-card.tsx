'use client';

import { useEffect, useRef, useState } from 'react';
import { drawCard, type CardData } from '@/lib/share-card';
import { localize } from '@/i18n';
import { SITE_NAME } from '@/lib/site';
import { useDict, useLang } from './lang';
import { CopyButton } from './copy-button';
import { PillButton } from './motion';

type Props = {
  card: Omit<CardData, 'credit'>;
  /** Text of the post on X. */
  post: string;
  /** Page the post links to. Its preview image shows up under the post. */
  path: string;
};

export function ShareCard({ card, post, path }: Props) {
  const { share: t, site } = useDict();
  const lang = useLang();
  const credit = `${SITE_NAME}. ${site.tagline}.`;
  const canvas = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const { time, moonShare, title, line } = card;

  useEffect(() => {
    let live = true;
    void document.fonts.ready.then(() => {
      if (!live || !canvas.current) return;
      const mono = getComputedStyle(canvas.current).fontFamily;
      const sans = getComputedStyle(document.body).fontFamily;
      drawCard(canvas.current, { time, moonShare, title, line, credit }, sans, mono);
    });
    return () => void (live = false);
  }, [time, moonShare, title, line, credit]);

  const link = () => location.origin + localize(lang, path);

  function postOnX() {
    const url = new URL('https://x.com/intent/post');
    url.searchParams.set('text', post);
    url.searchParams.set('url', `${link()}?from=x`);
    open(url, '_blank', 'noopener');
  }

  function save() {
    canvas.current!.toBlob(async (blob) => {
      if (!blob) return setFailed(true);
      const file = new File([blob], 'nightcourse.png', { type: 'image/png' });
      if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
        /* closing the share sheet also lands in catch, and needs no message */
        return navigator.share({ files: [file] }).catch(() => {});
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = file.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
    });
  }

  return (
    <div className="share">
      <canvas ref={canvas} width={1200} height={630} role="img" aria-label={`${title}. ${line}.`} />
      <div className="btns">
        <PillButton ghost onClick={postOnX}>
          {t.post}
        </PillButton>
        <CopyButton label={t.copy} text={() => `${post} ${link()}`} />
        <PillButton ghost onClick={save}>
          {failed ? t.failed : t.save}
        </PillButton>
      </div>
    </div>
  );
}
