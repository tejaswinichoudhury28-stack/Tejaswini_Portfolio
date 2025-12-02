import Header from '@/components/home/header';
import HeroSection from '@/components/home/hero-section';
import AboutSection from '@/components/home/about-section';
import SkillsSection from '@/components/home/skills-section';
import ServicesSection from '@/components/home/services-section';
import PortfolioSection from '@/components/home/portfolio-section';
import ContactSection from '@/components/home/contact-section';
import Footer from '@/components/home/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-col">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ServicesSection />
        <PortfolioSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
