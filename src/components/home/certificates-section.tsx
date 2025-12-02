'use client';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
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
      <Card className="group relative flex flex-col overflow-hidden rounded-lg bg-card shadow-lg transition-transform duration-300 ease-in-out hover:-translate-y-2">
        <div className="relative aspect-[4/3] w-full">
          {service.certificateUrl ? (
            <Image 
              src={service.certificateUrl} 
              alt={`${service.name} certificate`} 
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-muted">
              {certificateIconMap[service.name] || <Award className="h-16 w-16 text-muted-foreground/50" />}
            </div>
          )}
           <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        </div>
        <CardFooter className="absolute bottom-0 z-10 w-full flex-col items-start bg-gradient-to-t from-black/90 to-transparent p-4 transition-all duration-300">
          <CardTitle className="text-lg font-bold text-white group-hover:text-primary">{service.name}</CardTitle>
          <p className="mt-1 text-sm text-gray-300">{service.description}</p>
        </CardFooter>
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
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {isLoading ? (
             <div className="col-span-full flex justify-center items-center">
              <Loader className="h-10 w-10 animate-spin text-primary" />
            </div>
          ) : (
            services?.filter(service => service.name).map((service) => (
              <CertificateCard key={service.id} service={service} />
          )))}
        </div>
      </div>
    </section>
  );
}
