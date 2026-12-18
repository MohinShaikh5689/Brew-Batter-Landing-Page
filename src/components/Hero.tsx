import { ArrowDownRight, MapPin } from "lucide-react";
import mascot from "@/assets/brew.svg";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-inner">
        <div className="pitch">
          <a className="location" href="#contact"><MapPin size={17} /> Gaibi Nagar, Bhiwandi</a>
          <h1>Cold coffee.<br /><span>Hot waffles.</span></h1>
          <p>Grab a burger, split a box of momos, or stay for a Biscoff waffle. Find us opposite Amjadiya School.</p>
          <a className="action" href="#menu">Explore menu <ArrowDownRight /></a>
        </div>
        <img className="mascot" src={mascot} alt="A grinning BrewBatter coffee cup striding along with a waffle" />
      </div>
      <div className="checks" />
    </section>
  );
}
