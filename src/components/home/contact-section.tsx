'use client';
import { Mail, Phone, MapPin, Instagram, Linkedin, Loader } from 'lucide-react';
import { ContactForm } from './contact-form';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';


export default function ContactSection() {
    const firestore = useFirestore();
    const userId = 'tejaswini_choudhury';
  
    const userProfileRef = useMemoFirebase(
      () => (firestore ? doc(firestore, `users/${userId}`) : null),
      [firestore, userId]
    );
  
    const { data: profile, isLoading } = useDoc(userProfileRef);

    const contactDetails = profile ? [
        {
          icon: <Mail className="h-6 w-6 text-primary" />,
          label: 'Email',
          value: profile.email,
          href: `mailto:${profile.email}`,
        },
        {
          icon: <Phone className="h-6 w-6 text-primary" />,
          label: 'Phone',
          value: profile.phone,
          href: `tel:${profile.phone}`,
        },
        {
          icon: <Instagram className="h-6 w-6 text-primary" />,
          label: 'Instagram',
          value: profile.instagram,
          href: `https://www.instagram.com/${profile.instagram.replace('@','')}`,
        },
        {
          icon: <Linkedin className="h-6 w-6 text-primary" />,
          label: 'LinkedIn',
          value: profile.linkedin.split('/').filter(Boolean).pop(), // extract username
          href: profile.linkedin,
        },
        {
          icon: <MapPin className="h-6 w-6 text-primary" />,
          label: 'Location',
          value: profile.location,
        },
      ] : [];

  return (
    <section id="contact" className="relative w-full overflow-hidden bg-background py-24 sm:py-32">
      <div 
        className="absolute left-0 top-0 -z-10 h-full w-full transform-gpu overflow-hidden blur-3xl"
        aria-hidden="true"
      >
        <div 
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#3DF2FF] to-[#BE29EC] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
        ></div>
      </div>

      <div className="container relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Get In Touch</h2>
          <p className="mt-2 text-lg leading-8 text-foreground/60">
            Have a project in mind or just want to say hello? Let's connect.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
          {isLoading ? (
            <div className="flex justify-center items-center">
                <Loader className="h-10 w-10 animate-spin text-primary" />
            </div>
          ) : (
            <div className="flex flex-col gap-y-8">
            {contactDetails.map((detail) => (
              <div key={detail.label} className="flex gap-x-4">
                <div className="flex h-12 w-12 flex-none items-center justify-center rounded-lg bg-primary/10">
                  {detail.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{detail.label}</h3>
                  <p className="mt-1 text-foreground/80">
                    {detail.href ? (
                      <a href={detail.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                        {detail.value}
                      </a>
                    ) : (
                      detail.value
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
          )}

          <div className="rounded-xl bg-card p-8 shadow-lg shadow-primary/5">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
