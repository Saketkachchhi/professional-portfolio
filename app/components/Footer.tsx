const SOCIAL_LINKS = {
  linkedin: "https://linkedin.com/in/saketkachchhi",
  github: "https://github.com/Saketkachchhi",
};

const EMAIL = "saketkachchhi@gmail.com";
const RESUME_URL = "/resume.pdf";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-10 text-sm sm:flex-row sm:justify-between">
        <p className="text-slate-500">
          &copy; {new Date().getFullYear()} Saket Kachchhi. All rights reserved.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-slate-600 transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-slate-600 transition-colors hover:text-accent"
          >
            GitHub
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="font-medium text-slate-600 transition-colors hover:text-accent"
          >
            {EMAIL}
          </a>
          <a
            href="tel:+17326896495"
            className="font-medium text-slate-600 transition-colors hover:text-accent"
          >
            +1 (732) 689-6495
          </a>
          <a
            href={RESUME_URL}
            download="Saket_Kachchhi_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent underline underline-offset-4 transition-colors hover:text-slate-800"
          >
            Download Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
