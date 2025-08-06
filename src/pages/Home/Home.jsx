import HeroBannerSwiper from "./HeroBannerSwiper";
import TechnologyUsed from "./TechnologyUsed";
import TrustedCompanies from "./TrustedCompanies";

import img from "../../assets/tech-used-bg.svg";
import AboutUS from "./AboutUS";
import Achievements from "./Achievements";
import Blogs from "./Blogs";
import CaseStudy from "./CaseStudy";
import Contact from "./Contact";
import KeyFeatures from "./KeyFeatures";
import Reviews from "./Reviews";

const Home = () => {
  return (
    <main className="h">
      <article>
        {/* Hero Banner */}
        <section id="home" className="hero-banner  pb-20">
          <HeroBannerSwiper />
        </section>

        {/* Trusted Companies */}
        <section id="about" className="trusted-companies  pb-20">
          <TrustedCompanies />
        </section>

        {/* About us*/}
        <section className="About us  pb-20">
          <AboutUS />
        </section>

        {/*  KeyFeatures */}
        <section id="services" className="Key Features pb-40">
          <KeyFeatures />
        </section>

        {/*  Achievements */}
        <section className=" pb-20 ">
          <Achievements />
        </section>

        {/* Technology Used */}
        <section
          style={{
            backgroundImage: `url(${img})`,
          }}
          className={`technology-used   overflow-hidden bg-[#151a28]  bg-cover bg-left-bottom bg-no-repeat  py-12 md:bg-left `}
        >
          <TechnologyUsed />
        </section>

        {/* Case Studies*/}
        <section className="Case Studies  py-20">
          <CaseStudy />
        </section>

        {/* Blogs*/}
        <section id="blog" className="Case Studies   pb-20">
          <Blogs />
        </section>

        {/* Reviews*/}
        <section className="Reviews  pb-40">
          <Reviews />
        </section>

        {/* Contact */}
        <section id="contact" className="Contact  pb-20">
          <Contact />
        </section>
      </article>
    </main>
  );
};

export default Home;
