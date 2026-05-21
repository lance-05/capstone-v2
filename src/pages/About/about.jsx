import AboutHero    from "./sections/AboutHero";
import AboutContent from "./sections/AboutContent";
import AboutContact from "./sections/AboutContact";
import AboutTeam    from "./sections/AboutTeam";
import AboutMap     from "./sections/AboutMap";

export default function About() {
  return (
    <div className="w-full bg-bg overflow-x-hidden">
      <AboutHero />
      <AboutContent />
      <AboutContact />
      <AboutTeam />
      <AboutMap />
    </div>
  );
}