'use client';
import { Button } from '@/components/ui/button';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import Image from 'next/image';

export default function HeroSection() {
  const firestore = useFirestore();
  const userId = 'tejaswini_choudhury';

  const userProfileRef = useMemoFirebase(
    () => (firestore ? doc(firestore, `users/${userId}`) : null),
    [firestore, userId]
  );

  const { data: profile, isLoading } = useDoc(userProfileRef);

  if (isLoading) {
    return <section id="home" className="relative w-full overflow-hidden py-24 sm:py-32 md:py-40 flex items-center justify-center"><p>Loading...</p></section>;
  }

  return (
    <section id="home" className="relative w-full overflow-hidden py-24 sm:py-32 md:py-40">
      <div className="absolute inset-0 bg-grid-zinc-700/[0.2] [mask-image:linear-gradient(to_bottom,white_5%,transparent_100%)]"></div>
      <div 
        className="absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[-20rem]"
        aria-hidden="true"
      >
        <div 
          className="relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#3DF2FF] to-[#BE29EC] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
        ></div>
      </div>

      <div className="container relative z-10 grid grid-cols-1 items-center gap-x-8 gap-y-12 md:grid-cols-2">
        <div className="flex justify-center md:justify-start">
            <div className="relative group">
                <div className="absolute -inset-2 rounded-full bg-primary/50 blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative w-80 h-80 md:w-96 md:h-96">
                    {profile?.profilePicture && (
                       <Image
                         src={profile.profilePicture}
                         alt={profile.name || 'Profile picture'}
                         width={384}
                         height={384}
                         className="object-cover w-full h-full"
                         style={{
                           clipPath: 'path("M232.5 59.5C198.5 25.5 102.5 -20.5 41.5 32C-19.5 84.5 13.5 204 41.5 241C69.5 278 191.5 298 232.5 264C273.5 230 266.5 93.5 232.5 59.5Z")'
                         }}
                       />
                    )}
                    {!profile?.profilePicture && (
                        <div className="w-full h-full bg-muted flex items-center justify-center text-4xl font-bold"
                             style={{clipPath: 'path("M232.5 59.5C198.5 25.5 102.5 -20.5 41.5 32C-19.5 84.5 13.5 204 41.5 241C69.5 278 191.5 298 232.5 264C273.5 230 266.5 93.5 232.5 59.5Z")'}}
                        >
                            {profile?.name?.charAt(0) || 'T'}
                        </div>
                    )}
                </div>
            </div>
        </div>

        <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            {profile?.name}
            </h1>
            <p className="mt-2 text-xl text-primary">{profile?.title}</p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-foreground/80">
            {profile?.tagline}
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6 md:justify-start">
            <Button asChild size="lg" className="shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-shadow">
                <a href="#portfolio">View My Work</a>
            </Button>
            <Button asChild variant="outline" size="lg">
                <a href="#contact">Contact Me</a>
            </Button>
            </div>
        </div>
      </div>

       <div 
        className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
        aria-hidden="true"
      >
        <div 
          className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#3DF2FF] to-[#BE29EC] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
        ></div>
      </div>
    </section>
  );
}
