import { ImageResponse } from 'next/og';
import { dict, type Lang } from '@/i18n';
import { bigTime } from './ascii';
import { SITE_NAME } from './site';

export const OG_SIZE = { width: 1200, height: 630 };
const CELL = { width: 17, height: 30 };

/** Share card: large clock digits, a title, and who made it. */
export function ogCard(lang: Lang, time: string, title: string) {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        background: '#0000fe',
        color: '#fff',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {bigTime(time)
          .split('\n')
          .map((row, r) => (
            <div key={r} style={{ display: 'flex' }}>
              {[...row].map((c, i) => (
                <div key={i} style={{ ...CELL, background: c === '#' ? '#fff' : 'transparent' }} />
              ))}
            </div>
          ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ fontSize: 68, lineHeight: 1.05, letterSpacing: '-0.02em' }}>{title}</div>
        <div style={{ fontSize: 28 }}>{`${SITE_NAME}. ${dict(lang).site.tagline}.`}</div>
      </div>
    </div>,
    OG_SIZE,
  );
}
