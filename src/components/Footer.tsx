import { Instagram, Facebook, Twitter, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="relative w-12 h-12 flex items-center justify-center">
                {/* Circular border */}
                <div className="absolute inset-0 rounded-full border-2 border-primary-foreground bg-[#E8E4D0]"></div>
                {/* Logo image */}
                <img 
                  src="/bb.jpeg" 
                  alt="BrewBatter Logo" 
                  className="w-9 h-9 relative z-10 object-cover rounded-full" 
                  style={{ imageRendering: 'crisp-edges' }}
                />
              </div>
              <span className="font-serif text-2xl font-bold">
                Brew<span className="text-caramel">Batter</span>
              </span>
            </div>
            <p className="text-primary-foreground/70 max-w-sm mb-4">
              Where every sip and bite tells a story. Join us for unforgettable coffee, delicious food, and warm memories.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "Menu", "About", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-primary-foreground/70 hover:text-caramel transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Find Us</h4>
            <div className="flex gap-2 text-primary-foreground/70">
              <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <p>
                123 Coffee Street,<br />
                Downtown, City - 110001
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/60 text-sm">
          <p>© {currentYear} BrewBatter Cafe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
