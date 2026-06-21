import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nova Learning OS | 2026 Edu-Dashboard',
  description: 'Smart educational performance tracking and AI tutoring system.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-[#05070F] text-[#F1F5F9]">
        {children}
      </body>
    </html>
  );
}
