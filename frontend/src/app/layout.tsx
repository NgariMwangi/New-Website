import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/manrope';
import './globals.css';
import './hero.css';
import './navigation.css';
import './company.css';
import './services.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
export const metadata: Metadata = { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.nexgenfuelworks.com'), title: { default: 'NexGen Fuel Works | Petroleum Engineering in East Africa', template: '%s | NexGen Fuel Works' }, description: 'Fuel infrastructure, Wayne and Tokheim equipment, forecourt automation and precision engineering in Kenya, Uganda and Tanzania.', openGraph: { type: 'website', siteName: 'NexGen Fuel Works', images: [{ url: '/images/profile/image50.jpg', width: 1000, height: 532, alt: 'NexGen fuel infrastructure project' }] } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body id="top"><a className="skip-link" href="#main-content">Skip to content</a><Header /><main id="main-content">{children}</main><Footer /></body></html>; }
