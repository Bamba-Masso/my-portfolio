import NavBar from "./componants/navbar";
import Heros from "./componants/hero";
import About from "./componants/about";
import Services from "./componants/services";
import Resume from "./componants/resume";
import Projects from "./componants/projects";
import Contact from "./componants/contact";
import Footer from "./componants/footer";

export default function Home() {
  return (
    <>
      <NavBar />
      <main className="flex-1">
        <Heros />
        <About />
        <Services />
        <Resume />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
