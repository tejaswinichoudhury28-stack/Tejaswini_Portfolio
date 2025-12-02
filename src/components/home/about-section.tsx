import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AboutSection() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-image');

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
                I am Tejaswini Choudhury from Jagatsinghpur. I am pursuing my Btech in CSE to know more about this field. I am just learning the programming languages (c, python), HTML and CSS. I am very curious to learn different things.
              </p>
              <div className="mt-12">
                <h3 className="text-2xl font-bold tracking-tight text-primary">Education</h3>
                <dl className="mt-6 space-y-4 text-base leading-7 text-foreground/80">
                  <div className="relative">
                    <dt className="font-semibold text-foreground">B.Tech in CSE</dt>
                    <dd>Nalanda Institute of Technology, Bhubaneswar</dd>
                  </div>
                  <div className="relative">
                    <dt className="font-semibold text-foreground">12th (PCM, CS)</dt>
                    <dd>SVM Higher Secondary School - 84.83%</dd>
                  </div>
                  <div className="relative">
                    <dt className="font-semibold text-foreground">10th</dt>
                    <dd>Kanakeswar High School, Kanpur - 85.5%</dd>
                  </div>
                </dl>
              </div>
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
