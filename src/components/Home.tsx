import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Experience from "./Experience";
import Projects from "./Projects";
import Resume from "./Resume";
import Contact from "./Contact";

const Home = () => {
  return (
    <div className="portfolio-root">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Resume />
      <Contact />
    </div>
  );
};

export default Home;