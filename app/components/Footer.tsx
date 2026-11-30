const links = [
  { label: "GitHub", href: "https://github.com/mthlima13" },
  { label: "LinkedIn", href: "https://linkedin.com/in/matheus-lima-full/" },
  { label: "E-mail", href: "mailto:thetteu3@gmail.com" },
  { label: "WhatsApp", href: "https://wa.me/5531984009901" },
];

export default function Footer() {
  return (
    <footer className="py-10 px-4 border-t border-(--border) bg-white">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-4 text-center">
        <nav aria-label="Links do rodapé">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className="text-sm font-medium text-(--text-muted) hover:text-(--primary) transition-colors duration-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-sm text-(--text-muted)">
          © {new Date().getFullYear()} Matheus Fellipe Fernandes Lima. Todos os direitos reservados.
        </p>
        <p className="text-xs text-(--text-muted)">
          Feito com Next.js e Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
