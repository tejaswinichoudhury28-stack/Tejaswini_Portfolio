'use client';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { Loader } from 'lucide-react';


export default function PortfolioSection() {
  const firestore = useFirestore();
  const userId = 'tejaswini_choudhury';

  const projectsColRef = useMemoFirebase(
    () => (firestore ? collection(firestore, `users/${userId}/projects`) : null),
    [firestore, userId]
  );
  
  const { data: projects, isLoading } = useCollection(projectsColRef);

  // A helper to extract tags from a description or have some default tags
  const getTags = (project: any) => {
    if (project.tags && Array.isArray(project.tags)) {
      return project.tags;
    }
    // Simple logic to extract potential tags, can be improved
    const tags = new Set<string>();
    if (project.description?.toLowerCase().includes('next.js')) tags.add('Next.js');
    if (project.description?.toLowerCase().includes('web design')) tags.add('Web Design');
    if (project.description?.toLowerCase().includes('startup')) tags.add('Startup');
    return Array.from(tags).slice(0, 3);
  };


  return (
    <section id="portfolio" className="w-full bg-card py-24 sm:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">My Portfolio</h2>
          <p className="mt-2 text-lg leading-8 text-foreground/60">
            A selection of projects I've worked on.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none">
          {isLoading ? (
             <div className="col-span-full flex justify-center items-center">
                <Loader className="h-10 w-10 animate-spin text-primary" />
            </div>
          ) : (
            projects?.map((project) => (
            <Card key={project.id} className="overflow-hidden bg-background/50 shadow-lg transition-shadow duration-300 hover:shadow-primary/20">
              <div className="grid md:grid-cols-2">
                {project.image && (
                  <div className="relative h-64 md:h-full">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-col">
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold text-primary">{project.title}</CardTitle>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {getTags(project).map(tag => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardDescription>{project.description}</CardDescription>
                  </CardContent>
                  <CardFooter>
                    {project.liveDemoUrl && (
                        <Button asChild>
                        <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer">View Project</a>
                        </Button>
                    )}
                  </CardFooter>
                </div>
              </div>
            </Card>
          )))}
        </div>
      </div>
    </section>
  );
}
