import FAQsHero      from "./sections/FAQsHero";
import FAQsAccordion from "./sections/FAQsAccordion";
import FAQsCTA       from "./sections/FAQsCTA";

export default function FAQs() {
  return (
    <div className="w-full bg-bg overflow-x-hidden">
      <FAQsHero />
      <FAQsAccordion />
      <FAQsCTA />
    </div>
  );
}