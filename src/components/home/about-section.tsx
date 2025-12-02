'use client';
import Image from 'next/image';
import { useDoc, useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { doc, collection, orderBy, query } from 'firebase/firestore';
import { PlaceHolderImages } from '@/lib/placeholder-images';


export default function AboutSection() {
  const firestore = useFirestore();
  const userId = 'tejaswini_choudhury';
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-image');

  const userProfileRef = useMemoFirebase(
    () => (firestore ? doc(firestore, `users/${userId}`) : null),
    [firestore, userId]
  );
  const educationColRef = useMemoFirebase(
    () => (firestore ? query(collection(firestore, `users/${userId}/education`), orderBy('graduationYear', 'desc')) : null),
    [firestore, userId]
  );

  const { data: profile, isLoading: isProfileLoading } = useDoc(userProfileRef);
  const { data: education, isLoading: isEducationLoading } = useCollection(educationColRef);

  if (isProfileLoading || isEducationLoading) {
    return <section id="about" className="w-full bg-background py-24 sm:py-32 flex items-center justify-center"><p>Loading...</p></section>;
  }

  return (
    <section id="about" className="w-full bg-background py-24 sm:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            About Me
          </h2>
          <p className="mt-2 text-lg leading-8 text-foreground/60">
            A little bit about my journey and background.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-center">
          <div className="lg:pr-8 lg:pt-4">
            <div className="lg:max-w-lg">
              <h3 className="text-2xl font-bold tracking-tight text-primary">My Story</h3>
              <p className="mt-6 text-lg leading-8 text-foreground/80">
                {profile?.bio}
              </p>
              {education && education.length > 0 && (
                <div className="mt-12">
                  <h3 className="text-2xl font-bold tracking-tight text-primary">Education</h3>
                  <dl className="mt-6 space-y-4 text-base leading-7 text-foreground/80">
                    {education.map((edu) => (
                      <div key={edu.id} className="relative">
                        <dt className="font-semibold text-foreground">{edu.degree} in {edu.major}</dt>
                        <dd>{edu.institution} - {edu.graduationYear}</dd>
                         {edu.description && <dd className="mt-1 text-sm text-foreground/70">{edu.description}</dd>}
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </div>
          {aboutImage && (
            <Image
              src={aboutImage.imageUrl}
              alt={aboutImage.description}
              data-ai-hint={aboutImage.imageHint}
              className="w-full max-w-none rounded-xl shadow-xl ring-1 ring-border sm:w-[57rem] md:-ml-4 lg:-ml-0"
              width={600}
              height={800}
            />
          )}
        </div>
      </div>
    </section>
  );
}
