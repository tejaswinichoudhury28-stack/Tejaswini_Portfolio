import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

const projects = [
  {
    title: 'Wonderlight Adventure — Startup Website',
    description: 'A modern and responsive website developed for the Wonderlight Adventure startup. The project focused on creating a visually appealing and user-friendly interface to attract customers and showcase their adventure packages. Technologies used include Next.js, Tailwind CSS, and Framer Motion for animations.',
    image: PlaceHolderImages.find(img => img.id === 'wonderlight-project'),
    link: '#',
    tags: ['Web Design', 'Next.js', 'Startup'],
  },
];

export default function PortfolioSection() {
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
          {projects.map((project) => (
            <Card key={project.title} className="overflow-hidden bg-background/50 shadow-lg transition-shadow duration-300 hover:shadow-primary/20">
              <div className="grid md:grid-cols-2">
                {project.image && (
                  <div className="relative h-64 md:h-full">
                    <Image
                      src={project.image.imageUrl}
                      alt={project.image.description}
                      data-ai-hint={project.image.imageHint}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-col">
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold text-primary">{project.title}</CardTitle>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.map(tag => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardDescription>{project.description}</CardDescription>
                  </CardContent>
                  <CardFooter>
                    <Button asChild>
                      <a href={project.link} target="_blank" rel="noopener noreferrer">View Project</a>
                    </Button>
                  </CardFooter>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
