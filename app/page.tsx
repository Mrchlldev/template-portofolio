import { Hero } from "@/components/hero";
import { HomeIndex } from "@/components/home-index";
import { Marquee } from "@/components/marquee";

export default function Home() {
  return (
    <div className="relative overflow-x-clip">
      <Hero />
      <Marquee />
      <HomeIndex />
    </div>
  );
}
