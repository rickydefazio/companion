import './globals.css';
import { Inter } from 'next/font/google';
import ClientParticles from './components/ClientParticles';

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
        <ClientParticles />
        {children}
      </body>
    </html>
  );
}
