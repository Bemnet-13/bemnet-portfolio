export default function Footer() {
  return (
    <footer className="container-balanced py-12 text-sm text-white/60">
      <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center md:items-start justify-between gap-4">
        <p>
          &copy; {new Date().getFullYear()} Bemnet Aschalew. All rights
          reserved.
        </p>
        <div className="flex gap-4">
          <a
            href="mailto:bemnetaschalewwodaj@gmail.com"
            className="hover:text-white"
          >
            Email
          </a>
          <a
            href="https://linkedin.com/in/bemnet-aschalew-9868a2295"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Bemnet-13"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
