import { HeroCurrent } from "./HeroCurrent";
import { HeroIntro } from "./HeroIntro";
import { HeroMeta } from "./HeroMeta";
import { HeroName } from "./HeroName";
import { HeroPortrait } from "./HeroPortrait";

export function Hero() {
  return (
    <section id="top" className="pt-14">
      <div className="page">
        <HeroMeta />
        <HeroName />
        <div className="grid border-t border-line md:grid-cols-12">
          <HeroPortrait />
          <HeroIntro />
          <HeroCurrent />
        </div>
      </div>
    </section>
  );
}
