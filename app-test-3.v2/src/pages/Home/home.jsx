import Hero       from "./sections/Hero";
import Stats      from "./sections/Stats";
import Features   from "./sections/Features";
import HowItWorks from "./sections/HowItWorks";
import Benefits   from "./sections/Benefits";
import CTA        from "./sections/CTA";

export default function Home() {
  return (
    <div className="w-full bg-bg">
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <Benefits />
      <CTA />
    </div>
  );
}