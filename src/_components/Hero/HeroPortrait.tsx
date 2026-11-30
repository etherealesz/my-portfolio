import formalPhoto from "../../assets/foto_formal.png";
import { PROFILE } from "../../_constants/profile";

export function HeroPortrait() {
  return (
    <figure className="reveal border-line py-8 md:col-span-3 md:border-r md:pr-8">
      <div className="aspect-[4/5] max-w-[260px] overflow-hidden bg-surface">
        <img
          src={formalPhoto}
          alt={PROFILE.name}
          className="h-full w-full scale-[1.3] object-cover object-[50%_30%]"
        />
      </div>
      <figcaption className="label mt-3 normal-case tracking-normal">
        <span className="text-fg">Fig. 1</span> — {PROFILE.name}, {PROFILE.city}
        .
      </figcaption>
    </figure>
  );
}
