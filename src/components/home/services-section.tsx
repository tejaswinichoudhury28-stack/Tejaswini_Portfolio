import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Palette, LayoutTemplate, CodeXml, Clapperboard } from 'lucide-react';

const services = [
  {
    title: 'UI/UX Design',
    description: 'Wireframing, prototyping, and user-centric design to create intuitive and engaging digital experiences.',
    icon: <Palette className="h-8 w-8 text-accent" />,
  },
  {
    title: 'Web Design',
    description: 'Responsive and modern website layouts that are visually stunning and highly functional across all devices.',
    icon: <LayoutTemplate className="h-8 w-8 text-accent" />,
  },
  {
    title: 'Full-Stack Development',
    description: 'Complete frontend and backend development solutions, building robust and scalable web applications.',
    icon: <CodeXml className="h-8 w-8 text-accent" />,
  },
  {
    title: 'Template Design',
    description: 'Custom templates for photos, videos, and web use, designed to be beautiful and easy to use.',
    icon: <Clapperboard className="h-8 w-8 text-accent" />,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="w-full bg-background py-24 sm:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Services I Offer</h2>
          <p className="mt-2 text-lg leading-8 text-foreground/60">
            Crafting digital solutions tailored to your needs.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-4">
          {services.map((service) => (
            <Card key={service.title} className="transform-gpu bg-background/30 transition-all duration-300 hover:bg-card hover:shadow-2xl hover:shadow-primary/20">
              <CardHeader>
                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10">
                  {service.icon}
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <CardTitle className="text-xl font-bold text-primary">{service.title}</CardTitle>
                <p className="text-foreground/80">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
