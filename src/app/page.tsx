import SiteShell from '@/components/SiteShell';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import LearningCategories from '@/components/LearningCategories';
import CTASection from '@/components/CTASection';

export default function Home() {
  return (
    <SiteShell>
      <Hero />
      <Features />
      <LearningCategories />
      <CTASection
        title="Ready, set, spell!"
        subtitle="Start their first spelling adventure today."
      />
    </SiteShell>
  );
}
