import { PROFILE } from "../../_constants/profile";
import { useCopyToClipboard } from "../../_hooks/useCopyToClipboard";
import { toMailHref } from "../../_utils/format";
import { ContactLinks } from "./ContactLinks";
import { Footer } from "./Footer";

export function Contact() {
  const { copied, copy } = useCopyToClipboard();
  const mailHref = toMailHref(PROFILE.email);

  const copyEmail = async () => {
    if (!(await copy(PROFILE.email))) window.location.href = mailHref;
  };

  return (
    <section id="contact" className="border-t border-line">
      <div className="page pb-10 pt-20 md:pt-28">
        <p className="reveal label">
          <span className="text-accent">04</span> — contact
        </p>
        <h2 className="reveal serif mt-6 max-w-4xl text-5xl leading-[1.02] md:text-7xl">
          Have a role, a project, or just a question?{" "}
          <span className="italic text-muted">Write to me.</span>
        </h2>

        <div className="reveal mt-14 border-y border-line py-8">
          <a
            href={mailHref}
            className="serif ulink break-all text-[clamp(1.75rem,5.4vw,4.75rem)] leading-tight text-accent"
          >
            {PROFILE.email}
          </a>
          <div className="mt-4">
            <button
              onClick={copyEmail}
              className="label transition hover:text-fg"
            >
              {copied ? "Copied to clipboard ✓" : "Copy address"}
            </button>
          </div>
        </div>

        <ContactLinks />
        <Footer />
      </div>
    </section>
  );
}
