import { Hero214 } from "@/components/hero214";
import { About10 } from "@/components/about10";
import { Feature202 } from "@/components/feature202";
import { Projects12 } from "@/components/projects12";
import { Stats15 } from "@/components/stats15";
import { Contact33 } from "@/components/contact33";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-black">
      <main className="flex-grow container mx-auto">
        <Hero214 />
        <Stats15 />
        <Feature202 />
        <Projects12 />
        <About10 />
        <Contact33 
          title="Kontaktujte nás" 
          description="Máte zájem o spolupráci? Jsme připraveni vás vyslechnout a odpovědět na všechny vaše dotazy."
        />
      </main>
    </div>
  );
}
