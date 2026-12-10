import { Contact } from "@/components/sections/Contact";

export function Footer() {
  return (
    <footer className="relative">
      <div aria-hidden="true" className="section-atmosphere contact-atmosphere" />
      <Contact />
      <div className="py-8 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-sans text-[10px] tracking-widest uppercase text-white/85">
          &copy; {new Date().getFullYear()} All Rights Reserved.
        </p>

        <div className="flex gap-8 font-sans text-[10px] tracking-widest uppercase text-white/85">
          <a href="https://github.com/elvislin125" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub</a>
          <a href="https://linkedin.com/in/elvislin125" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
