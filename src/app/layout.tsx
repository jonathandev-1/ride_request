
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/frontend/components/ui/toaster";

export const metadata: Metadata = {
  title: 'VoyageConnect - Reliable Ride Sharing',
  description: 'Request rides from available riders in real time with AI-powered route optimization.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
