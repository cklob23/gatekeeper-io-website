import { ComingSoon } from "@/components/ComingSoon";
import { Contact } from "@/components/Contact";
import { FAQ } from "@/components/FAQ";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { JsonLd } from "@/components/JsonLd";
import { Services } from "@/components/Services";
import { Why } from "@/components/Why";

export default function Home() {
  return (
    <>
      <JsonLd />
      <Hero />
      <HowItWorks />
      <Services />
      <ComingSoon />
      <Why />
      <FAQ />
      <Contact />
    </>
  );
}
