import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'CristInA | Evidence Intelligence Platform', description: 'Plataforma de inteligencia y verificación basada en evidencia para procesos de selección' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="es"><body>{children}</body></html>; }
