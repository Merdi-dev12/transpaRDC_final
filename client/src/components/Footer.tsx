import { Link } from "wouter";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Services: [
      { label: "Traçabilité produits", href: "#" },
      { label: "Gestion factures", href: "#" },
      { label: "Blockchain Hedera", href: "#" },
      { label: "Audit & Conformité", href: "#" },
    ],
    Fonctionnalités: [
      { label: "QR Code dynamique", href: "#" },
      { label: "Score de réputation", href: "#" },
      { label: "Tableau de bord", href: "#" },
      { label: "API développeurs", href: "#" },
    ],
    Contact: [
      { label: "Support client", href: "#" },
      { label: "Documentation", href: "#" },
      { label: "Partenariats", href: "#" },
      { label: "Carrières", href: "#" },
    ],
    Légal: [
      { label: "Mentions légales", href: "#" },
      { label: "Confidentialité", href: "#" },
      { label: "CGU", href: "#" },
      { label: "Cookies", href: "#" },
    ],
  };

  return (
    <footer className="border-t bg-card" data-testid="footer-main">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-sm mb-4" data-testid={`footer-heading-${category.toLowerCase()}`}>
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground" data-testid="text-copyright">
            © {currentYear} TranspaRDC. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-social-linkedin">
              LinkedIn
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-social-twitter">
              Twitter
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-social-github">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
