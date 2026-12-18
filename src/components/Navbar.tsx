import { ArrowUpRight } from "lucide-react";

export function Wordmark() {
  return (
    <a className="brand" href="#home">
      <img src="/bb.jpeg" alt="" width="56" height="56" />
      <span>Brew<strong>Batter</strong></span>
    </a>
  );
}

export default function Navbar() {
  return (
    <header>
      <nav className="wrap mast" aria-label="Main">
        <Wordmark />
        <div className="links">
          <a href="#menu">Menu</a>
          <a href="#about">Combos</a>
          <a href="#contact">Visit us</a>
        </div>
        <a className="order" href="https://wa.me/917304621356">WhatsApp <ArrowUpRight size={18} /></a>
      </nav>
    </header>
  );
}
