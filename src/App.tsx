import "./App.css";
import Experience from "./Sections/Experience";
import Header from "./Sections/Header";
import Hero from "./Sections/Hero";
import Pottery from "./Sections/Pottery";
import Projects from "./Sections/Projects";
import Contact from "./Sections/Contact";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Pottery />
        <Contact />
      </main>
    </>
  );
}

export default App;
