import Link from 'next/link';
import { Logo } from './Logo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-card">
      <div className="container py-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex flex-col items-center gap-2 text-center md:items-start md:text-left">
            <Logo />
            <p className="text-sm text-muted-foreground">
              Find your next home in Lagos, hassle-free.
            </p>
          </div>
          <div className="flex gap-6 text-sm font-medium">
            <Link href="/about" className="hover:text-primary transition-colors">
              About Us
            </Link>
            <Link href="/listings" className="hover:text-primary transition-colors">
              Listings
            </Link>
            <Link href="/contact" className="hover:text-primary transition-colors">
              Contact
            </Link>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} Lagos Rent Finder. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
