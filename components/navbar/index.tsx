import Link from "next/link";
import { Hexagon } from "lucide-react";

export function Navbar() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Alma Dourada, página inicial">
        <span className="brand-mark"><Hexagon size={21} strokeWidth={2.4} /></span>
        <span>ALMA<br />DOURADA</span>
      </Link>
      <nav aria-label="Navegação principal">
        <Link href="/#historia">Nossa história</Link>
        <Link href="/#sabores">Floradas</Link>
        <Link href="/contatos">Contato</Link>
      </nav>
      <Link className="header-cta" href="/#sabores">Conheça o mel</Link>
    </header>
  );
}
