import { JetBrains_Mono, Outfit } from 'next/font/google';

/* latin-ext has the Turkish letters */
const sans = Outfit({ subsets: ['latin', 'latin-ext'], variable: '--font-sans' });
const mono = JetBrains_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-mono' });
export const fonts = `${sans.variable} ${mono.variable}`;
