import Link from 'next/link';
import { Button } from './ui/button';
import Image from 'next/image';

const Header = () => {
  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo-with-text.jpeg" alt="PawMe Logo" width={120} height={40} className="object-contain" />
        </Link>
        <Button>Pre-order Now</Button>
      </div>
    </header>
  );
};

export default Header;
