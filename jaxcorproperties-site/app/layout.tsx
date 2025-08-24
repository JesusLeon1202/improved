export const metadata = { title: 'JaxCor Properties LLC', description: 'Florida Real Estate Solutions—Fast, Fair, and Friendly' };
import './globals.css';
import React from 'react';
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
