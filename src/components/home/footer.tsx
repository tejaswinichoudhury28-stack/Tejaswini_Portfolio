'use client';
import { Mail, Loader } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';


export default function Footer() {
  const currentYear = new Date().getFullYear();
  const firestore = useFirestore();
  const userId = 'tejaswini_choudhury';

  const userProfileRef = useMemoFirebase(
    () => (firestore ? doc(firestore, `users/${userId}`) : null),
    [firestore, userId]
  );
  
  const { data: profile, isLoading } = useDoc(userProfileRef);

  return (
    <footer className="w-full border-t border-border/40 bg-background">
      <div className="container flex flex-col items-center justify-between gap-4 py-6 md:flex-row">
        <p className="text-sm text-foreground/60">
          &copy; {currentYear} Tejaswini Choudhury. All rights reserved.
        </p>
        <div className="flex items-center gap-2">
          {isLoading ? <Loader className="h-5 w-5 animate-spin" /> : (
            <>
              {profile?.email && (
                <Button
                  asChild
                  variant="ghost"
                  size="icon"
                  aria-label="Email"
                >
                  <Link href={`mailto:${profile.email}`} target="_blank" rel="noopener noreferrer">
                    <Mail className="h-5 w-5" />
                  </Link>
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    </footer>
  );
}
