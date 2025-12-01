import './globals.css';
import 'react-toastify/dist/ReactToastify.css';

import type {Metadata} from 'next';
import {IM_Fell_English_SC, Libre_Baskerville} from 'next/font/google';
import {ToastContainer} from 'react-toastify';

const imFellEnglishSC = IM_Fell_English_SC({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-headline',
});

const libreBaskerville = Libre_Baskerville({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-body',
});

import {config} from '@/lib/config';

/**
 * Metadata for the application, including title and description.
 * Pulled from the application configuration.
 */
export const metadata: Metadata = {
  title: config.app.title,
  description: config.app.description,
};

/**
 * Root layout component for the application.
 * It sets up the HTML structure, fonts, and global providers (like ToastContainer).
 *
 * @param {Readonly<{children: React.ReactNode}>} props - The component props.
 * @param {React.ReactNode} props.children - The child components to render within the layout.
 * @returns {JSX.Element} The rendered root layout.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${imFellEnglishSC.variable} ${libreBaskerville.variable}`}
    >
      <body className="font-body antialiased">
        {children}
        <ToastContainer
          position="bottom-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </body>
    </html>
  );
}
