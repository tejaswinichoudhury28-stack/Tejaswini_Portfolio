'use client';
import { Card, CardContent } from '@/components/ui/card';
import { CodeXml, Palette, LayoutTemplate, Film, Star, Loader } from 'lucide-react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';

// A map to associate skill names with icons
const skillIconMap: { [key: string]: React.ReactNode } = {
  'C Language': <CodeXml className="h-10 w-10 text-primary" />,
  'HTML': <Palette className="h-10 w-10 text-primary" />,
  'Web Design': <LayoutTemplate className="h-10 w-10 text-primary" />,
  'Template Design': <Star className="h-10 w-10 text-primary" />,
  'Photo & Video Template Creation': <Film className="h-10 w-10 text-primary" />,
  'Full-Stack Web Development': <CodeXml className="h-10 w-10 text-primary" />,
  'UI/UX Design': <Palette className="h-10 w-10 text-primary" />,
};


export default function SkillsSection() {
  const firestore = useFirestore();
  const userId = 'tejaswini_choudhury';

  const skillsColRef = useMemoFirebase(
    () => (firestore ? collection(firestore, `users/${userId}/skills`) : null),
    [firestore, userId]
  );
  
  const { data: skills, isLoading } = useCollection(skillsColRef);

  return (
    <section id="skills" className="w-full bg-card py-24 sm:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">My Skills</h2>
          <p className="mt-2 text-lg leading-8 text-foreground/60">
            A showcase of my technical abilities and creative talents.
          </p>
        </div>
        <div className="mx-auto mt-16 grid grid-cols-2 gap-4 text-center md:grid-cols-3 lg:grid-cols-5 lg:gap-8">
          {isLoading ? (
            <div className="col-span-full flex justify-center items-center">
              <Loader className="h-10 w-10 animate-spin text-primary" />
            </div>
          ) : (
            skills?.map((skill) => (
              <Card key={skill.id} className="group transform-gpu border-2 border-transparent bg-background/50 p-4 transition-all duration-300 hover:-translate-y-2 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20">
                <CardContent className="flex flex-col items-center justify-center gap-4 p-2">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
                    {skillIconMap[skill.name] || <Star className="h-10 w-10 text-primary" />}
                  </div>
                  <p className="font-semibold">{skill.name}</p>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
