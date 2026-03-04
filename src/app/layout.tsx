import type { Metadata } from 'next';
import './globals.css';
import ClientLayout from './client-layout';

export const metadata: Metadata = {
    title: 'GeoGuiz — Arcade Geography Quiz',
    description: 'Test your geography knowledge in an arcade-style multiplayer quiz game! Flags, capitals, and map challenges await.',
    keywords: ['geography', 'quiz', 'arcade', 'multiplayer', 'flags', 'capitals', 'game'],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="dark">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            </head>
            <body className="bg-arcade-bg text-white antialiased min-h-screen">
                <ClientLayout>{children}</ClientLayout>
            </body>
        </html>
    );
}
