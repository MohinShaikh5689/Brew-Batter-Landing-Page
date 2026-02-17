import { Button } from "@/components/ui/button";
import { ArrowRight, Coffee, Star } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="BrewBatter cafe delicious food and drinks spread"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-gradient" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-20">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-accent-foreground/10 backdrop-blur-sm border border-accent-foreground/20 rounded-full px-4 py-2 mb-6 animate-fade-up">
            <Star className="w-4 h-4 text-caramel fill-current" />
            <span className="text-accent-foreground text-sm font-medium">
              Freshly Brewed Happiness
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Where Every Sip & Bite is{" "}
            <span className="text-caramel">Unforgettable</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: "0.2s" }}>
            From artisan coffees to crispy momos, creamy shakes to fluffy waffles — discover your new favorite at BrewBatter Cafe.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <Button variant="hero" size="xl">
              <Coffee className="w-5 h-5" />
              Explore Menu
            </Button>
            <Button variant="heroOutline" size="xl">
              Visit Us
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Stats */}
          {/* <div className="grid grid-cols-3 gap-6 mt-16 pt-8 border-t border-primary-foreground/20 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <div className="text-center">
              <p className="font-serif text-3xl md:text-4xl font-bold text-caramel">50+</p>
              <p className="text-primary-foreground/70 text-sm md:text-base">Menu Items</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-3xl md:text-4xl font-bold text-caramel">5K+</p>
              <p className="text-primary-foreground/70 text-sm md:text-base">Happy Customers</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-3xl md:text-4xl font-bold text-caramel">4.9</p>
              <p className="text-primary-foreground/70 text-sm md:text-base">Rating</p>
            </div>
          </div> */}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/50 flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
