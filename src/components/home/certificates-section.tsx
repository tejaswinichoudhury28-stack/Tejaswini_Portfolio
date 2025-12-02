'use client';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Palette, LayoutTemplate, CodeXml, Clapperboard, Star, Loader, Award } from 'lucide-react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import Link from 'next/link';
import Image from 'next/image';

const certificateIconMap: { [key: string]: React.ReactNode } = {
  'UI/UX Design': <Palette className="h-8 w-8 text-accent" />,
  'Web Design': <LayoutTemplate className="h-8 w-8 text-accent" />,
  'Full-Stack Development': <CodeXml className="h-8 w-8 text-accent" />,
  'Template Design': <Clapperboard className="h-8 w-8 text-accent" />,
};

export default function CertificatesSection() {
    const firestore = useFirestore();
    const userId = 'tejaswini_choudhury';
  
    const servicesColRef = useMemoFirebase(
      () => (firestore ? collection(firestore, `users/${userId}/services`) : null),
      [firestore, userId]
    );
    
    const { data: services, isLoading } = useCollection(servicesColRef);

    const CertificateCard = ({ service }: { service: any }) => (
      <Card className="transform-gpu bg-background/30 transition-all duration-300 hover:bg-card hover:shadow-2xl hover:shadow-primary/20 flex flex-col">
        <CardHeader>
          <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10">
            {service.certificateUrl ? (
                <div className="relative h-16 w-16">
                    <Image src={service.certificateUrl} alt={`${service.name} certificate`} layout="fill" objectFit="cover" className="rounded-lg" />
                </div>
            ) : (
                certificateIconMap[service.name] || <Award className="h-8 w-8 text-accent" />
            )}
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-2 flex-grow">
          <CardTitle className="text-xl font-bold text-primary">{service.name}</CardTitle>
          <p className="text-foreground/80">{service.description}</p>
        </CardContent>
      </Card>
    );

  return (
    <section id="certificates" className="w-full bg-background py-24 sm:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">My Certificates</h2>
          <p className="mt-2 text-lg leading-8 text-foreground/60">
            A showcase of my certifications and qualifications.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-4">
          {isLoading ? (
             <div className="col-span-full flex justify-center items-center">
              <Loader className="h-10 w-10 animate-spin text-primary" />
            </div>
          ) : (
            services?.map((service) => (
              <CertificateCard key={service.id} service={service} />
          )))}
        </div>
      </div>
    </section>
  );
}
