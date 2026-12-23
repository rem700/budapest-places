import '../globals.css';
import { site } from '@/lib/site';
export const metadata = { title: site.name, robots: { index: false } };
export default function L({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
