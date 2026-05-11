// @ts-nocheck
import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { Inter, Orbitron } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const orbitron = Orbitron({ subsets: ['latin'], variable: '--font-orbitron' });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${inter.variable} ${orbitron.variable} font-inter bg-background text-white antialiased`}>
      <Component {...pageProps} />
    </div>
  );
}
