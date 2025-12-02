"use client";

import { useState } from 'react';
import Link from 'next/link';
import {
  Menu,
  X,
  Code,
  User,
  Star,
  Briefcase,
  Folder,
  Mail,
  Shield,
  Award,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const navLinks = [
  { href: '#about', label: 'About', icon: <User className="h-5 w-5" /> },
  { href: '#skills', label: 'Skills', icon: <Star className="h-5 w-5" /> },
  { href: '#certificates', label: 'Certificates', icon: <Award className="h-5 w-5" /> },
  { href: '#portfolio', label: 'Portfolio', icon: <Folder className="h-5 w-5" /> },
  { href: '#contact', label: 'Contact', icon: <Mail className="h-5 w-5" /> },
];

const adminLink = { href: '/admin', label: 'Admin', icon: <Shield className="h-5 w-5" /> };


export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="flex items-center space-x-2 md:flex-1">
          <Code className="h-6 w-6 text-primary" />
        </Link>
        
        <TooltipProvider>
          <nav className="hidden items-center justify-center space-x-2 md:flex">
            {navLinks.map((link) => (
              <Tooltip key={link.href}>
                <TooltipTrigger asChild>
                  <Button asChild variant="ghost" size="icon">
                    <Link
                      href={link.href}
                      aria-label={link.label}
                      className="text-foreground/60 transition-colors hover:text-foreground/80"
                    >
                      {link.icon}
                    </Link>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{link.label}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </nav>
        </TooltipProvider>
        
        <div className="flex flex-1 items-center justify-end space-x-4">
          <TooltipProvider>
             <Tooltip>
                <TooltipTrigger asChild>
                  <Button asChild variant="ghost" size="icon">
                    <Link
                      href={adminLink.href}
                      aria-label={adminLink.label}
                      className="text-foreground/60 transition-colors hover:text-foreground/80"
                    >
                      {adminLink.icon}
                    </Link>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{adminLink.label}</p>
                </TooltipContent>
              </Tooltip>
          </TooltipProvider>
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <Link href="/" className="mr-6 flex items-center space-x-2">
                <Code className="h-6 w-6 text-primary" />
              </Link>
              <div className="mt-6 flex flex-col space-y-2">
                {navLinks.map((link) => (
                  <Button
                    key={link.href}
                    asChild
                    variant="ghost"
                    className="justify-start gap-3"
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.icon}
                      <span className="text-lg font-medium text-foreground/80 transition-colors hover:text-foreground">
                        {link.label}
                      </span>
                    </Link>
                  </Button>
                ))}
                 <Button
                    asChild
                    variant="ghost"
                    className="justify-start gap-3"
                  >
                    <Link
                      href={adminLink.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {adminLink.icon}
                      <span className="text-lg font-medium text-foreground/80 transition-colors hover:text-foreground">
                        {adminLink.label}
                      </span>
                    </Link>
                  </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
