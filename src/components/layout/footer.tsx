import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Youtube, GanttChartSquare } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-secondary/50">
      <div className="container py-12 px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
                <GanttChartSquare className="h-6 w-6 text-primary" />
                <span className="font-bold font-headline text-lg">Digital Bangladesh Hub</span>
            </Link>
            <p className="text-sm text-muted-foreground">শেখো, আয় করো, এগিয়ে যাও অনলাইনের জগতে।</p>
          </div>
          
          <div>
            <h4 className="font-headline font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-muted-foreground hover:text-primary">হোম</Link></li>
              <li><Link href="/sectors" className="text-muted-foreground hover:text-primary">সেক্টর</Link></li>
              <li><Link href="/blog" className="text-muted-foreground hover:text-primary">ব্লগ</Link></li>
              <li><Link href="/resources" className="text-muted-foreground hover:text-primary">রিসোর্স</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Email: contact@dbh.gov.bd</li>
              <li>Phone: +880 1234 567890</li>
              <li>Address: Dhaka, Bangladesh</li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <Link href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary"><Facebook /></Link>
              <Link href="#" aria-label="Twitter" className="text-muted-foreground hover:text-primary"><Twitter /></Link>
              <Link href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary"><Linkedin /></Link>
              <Link href="#" aria-label="YouTube" className="text-muted-foreground hover:text-primary"><Youtube /></Link>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} Digital Bangladesh Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
