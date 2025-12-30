import Link from 'next/link';
import { Facebook, Twitter, Instagram } from 'lucide-react';
import Logo from './logo';
import NewsletterForm from './newsletter-form';
import { Separator } from './ui/separator';

const Footer = () => {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="flex flex-col items-center lg:items-start">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Logo />
              <span className="font-headline text-xl font-bold">PawMe</span>
            </Link>
            <p className="text-muted-foreground text-center lg:text-left">Your pet's happiness, delivered.</p>
            <div className="flex space-x-4 mt-4">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-6 w-6" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col items-center lg:items-end">
            <h3 className="font-headline font-semibold text-lg mb-2">Subscribe to our Newsletter</h3>
            <p className="text-muted-foreground mb-4 text-center lg:text-right">Subscribe to our newsletter for the latest updates and offers.</p>
            <NewsletterForm />
          </div>
        </div>
        <Separator className="my-8" />
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} PawMe. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
