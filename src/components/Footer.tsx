import { ArrowUp } from "lucide-react";
import { Wordmark } from "./Navbar";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Wordmark />
        <span>© {new Date().getFullYear()} BrewBatter Café</span>
        <a href="#home" aria-label="Back to top"><ArrowUp /></a>
      </div>
    </footer>
  );
}
