import { About } from "../sections/About";
import { AreaGuide } from "../sections/AreaGuide";
import { Cta } from "../sections/Cta";
import { Faq } from "../sections/Faq";
import { Hero } from "../sections/Hero";
import { Listings } from "../sections/Listings";
import { Marquee } from "../sections/Marquee";
import { Process } from "../sections/Process";
import { Services } from "../sections/Services";
import { Testimonial } from "../sections/Testimonial";

export const Home = () => (
  <>
    <Hero />
    <Marquee />
    <About />
    <Listings />
    <AreaGuide />
    <Services />
    <Process />
    <Testimonial />
    <Faq />
    <Cta />
  </>
);
