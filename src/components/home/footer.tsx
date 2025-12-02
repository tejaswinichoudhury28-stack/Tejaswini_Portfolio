import { Instagram, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const socialLinks = [
  {
    href: 'https://www.linkedin.com/in/raghab-barik-raghab-barik-b44692337',
    icon: <Linkedin className="h-5 w-5" />,
    label: 'LinkedIn',
  },
  {
    href: 'https://www.instagram.com/mr_raghab_786',
    icon: <Instagram className="h-5 w-5" />,
    label: 'Instagram',
  },
  {
    href: 'mailto:choudhurytejaswini28@gmail.com',
    icon: <Mail className="h-5 w-5" />,
    label: 'Email',
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border/40 bg-background">
      <div className="container flex flex-col items-center justify-between gap-4 py-6 md:flex-row">
        <p className="text-sm text-foreground/60">
          &copy; {currentYear} Tejaswini Choudhury. All rights reserved.
        </p>
        <div className="flex items-center gap-2">
          {socialLinks.map((link) => (
            <Button
              key={link.label}
              asChild
              variant="ghost"
              size="icon"
              aria-label={link.label}
            >
              <Link href={link.href} target="_blank" rel="noopener noreferrer">
                {link.icon}
              </Link>
            </Button>
          ))}
        </div>
      </div>
    </footer>
  );
}
