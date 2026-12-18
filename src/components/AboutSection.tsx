import { ArrowUpRight } from "lucide-react";
import { menu } from "@/menu";
import momos from "@/assets/momos.jpg";
import fries from "@/assets/fries.jpg";

const featured = menu[0][0].items.filter(item =>
  ["Burger Combo", "Variety Box", "Friends Combo"].includes(item.name)
);

export default function AboutSection() {
  return (
    <section id="about">
      <div className="wrap band duo">
        <div className="snaps">
          <img loading="lazy" src={fries} alt="Fries" />
          <img loading="lazy" src={momos} alt="Momos with dipping sauce" />
        </div>
        <div>
          <h2>Combo picks</h2>
          <p>Choose a combo to ask about it on WhatsApp.</p>
          {featured.map(item => (
            <a className="combo" key={item.name}
              href={"https://wa.me/917304621356?text=" + encodeURIComponent("Hi BrewBatter! Is the " + item.name + " available?")}>
              <span>{item.name}</span>₹{item.prices[0]} <ArrowUpRight />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
