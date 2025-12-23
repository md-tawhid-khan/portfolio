import About from "@/component/modules/about";
import Contact from "@/component/modules/contact";
import Education from "@/component/modules/education";
import HeroSection from "@/component/modules/herosection";
import Project from "@/component/modules/project";
import Skills from "@/component/modules/skills";


export default function Home() {
  return (
    <div className=" min-h-screen ">
      <main className="flex flex-col justify-center items-center mx-10">
        <HeroSection/>
       <About/>
       <Education/>
       <Skills/>
       <Project/>
       <Contact/>
      </main>
    </div>
  );
}
