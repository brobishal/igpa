import { ArrowLink, Band, Eyebrow } from "@/components/site/blocks";
import { LogoSlider } from "@/components/sections/home/logo-slider";

export function Partners() {
  return (
    <Band>
      <div className="text-center">
        <Eyebrow>Who we work with</Eyebrow>
        <h2 className="mt-4 text-3xl font-bold md:text-4xl">Our Partners</h2>
      </div>
      <LogoSlider>
        <ArrowLink href="/about/partners">What we did with each</ArrowLink>
      </LogoSlider>
    </Band>
  );
}
