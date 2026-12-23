import { OG_SIZE, ogCard } from '@/lib/og';

export const alt = 'Daily Five: five questions about Midnight, new every day';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return ogCard('00:00', 'Daily Five. New questions every midnight.');
}
