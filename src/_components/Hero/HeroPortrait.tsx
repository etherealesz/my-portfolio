import portrait from "../../assets/portrait.jpg";
import { PROFILE } from "../../_constants/profile";

export function HeroPortrait() {
  return (
    <figure className="reveal border-line py-8 md:col-span-3 md:border-r md:pr-8">
      <div className="aspect-[3/4] max-w-[260px] overflow-hidden bg-surface">
        <img
          src={portrait}
          alt={PROFILE.name}
          className="h-full w-full object-cover object-top"
        />
      </div>
      <figcaption className="label mt-3 normal-case tracking-normal">
        <span className="text-fg">Fig. 1</span> — {PROFILE.name}, {PROFILE.city}
        .
      </figcaption>
    </figure>
  );
}
