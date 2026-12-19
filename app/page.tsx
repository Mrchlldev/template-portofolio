import { Hero } from "@/components/hero";
import { HomeIndex } from "@/components/home-index";
import { Marquee } from "@/components/marquee";
import { Preloader } from "@/components/preloader";

export default function Home() {
  return (
    <div className="relative overflow-x-clip">
      <Preloader />
      <Hero />
      <Marquee />
      <HomeIndex />
    </div>
  );
}
