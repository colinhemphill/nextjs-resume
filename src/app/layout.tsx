import './styles/globals.css';
import { personal } from '@content';
import Footer from '@src/components/footer/footer';
import Header from '@src/components/header/header';
import { deployURL, protocol } from '@src/helpers/environment';
import { cn, fullName } from '@src/helpers/utilities';
import { Metadata, Viewport } from 'next';
import { ThemeProvider } from 'next-themes';
import { Albert_Sans, JetBrains_Mono } from 'next/font/google';
import { PropsWithChildren, ReactNode } from 'react';

const albert = Albert_Sans({
  display: 'swap',
  subsets: ['latin'],
  variable: '--font-albert',
});

const jetBrainsMono = JetBrains_Mono({
  display: 'swap',
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
});

export const generateMetadata = async (): Promise<Metadata> => {
  'use cache';

  const baseURL = `${protocol}://${deployURL ?? ''}`;
  const siteName = `${fullName} Professional Résumé`;
  const title = `Résumé | ${fullName}`;
  const description = `Professional résumé for ${fullName}.`;

  return {
    applicationName: siteName,
    authors: { name: fullName },
    creator: fullName,
    description,
    generator: 'Next.js',
    keywords: ['resume', fullName, 'next.js', 'pdf'],
    metadataBase: deployURL ? baseURL : undefined,
    openGraph: {
      type: 'profile',
      firstName: personal.givenName,
      lastName: personal.familyName,
      title,
      description,
      siteName,
      url: baseURL,
    },
    title,
    twitter: {
      site: siteName,
      creator: fullName,
      description,
      title,
    },
  };
};

export const viewport: Viewport = {
  initialScale: 1,
  width: 'device-width',
};

export default async function RootLayout({
  children,
}: PropsWithChildren): Promise<ReactNode> {
  return (
    <html
      lang="en"
      className={cn(albert.variable, jetBrainsMono.variable)}
      suppressHydrationWarning
    >
      <body className="bg-neutral-1 text-neutral-12 selection:bg-accent-11 selection:text-neutral-1">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="space-y-12">
            <Header />
            <main>{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
