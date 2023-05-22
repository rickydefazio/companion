import ParticlesBackground from './components/ParticlesBackground';
import './globals.css';
import { Inter } from 'next/font/google';

import dynamic from 'next/dynamic';

const ParticlesBg = dynamic(() => import('./components/ParticlesBackground'), {
  ssr: false
});

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Companion',
  description: 'Artificial Intelligence App'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' data-theme='cupcake'>
      <body className={inter.className}>
        <ParticlesBg />
        {children}
      </body>
    </html>
  );
}
