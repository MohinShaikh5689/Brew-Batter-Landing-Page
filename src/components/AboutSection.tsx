import { Heart, Leaf, Users, Clock } from "lucide-react";
import coffeeImg from "@/assets/coffee.jpg";

const features = [
  {
    icon: Heart,
    title: "Made with Love",
    description: "Every dish is prepared with passion and care by our talented team.",
  },
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "We source only the finest, freshest ingredients for our recipes.",
  },
  {
    icon: Users,
    title: "Community First",
    description: "We're more than a cafe — we're your neighborhood gathering spot.",
  },
  {
    icon: Clock,
    title: "Quick Service",
    description: "Quality doesn't mean waiting. Enjoy prompt service every visit.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-elevated">
              <img
                src={coffeeImg}
                alt="BrewBatter artisan coffee"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark/40 to-transparent" />
            </div>
            
            {/* Floating Card */}
            {/* <div className="absolute -bottom-6 -right-6 md:bottom-8 md:-right-8 bg-card rounded-2xl shadow-elevated p-6 max-w-[200px]">
              <p className="font-serif text-4xl font-bold text-accent mb-1">5+</p>
              <p className="text-muted-foreground text-sm">Years of Serving Joy</p>
            </div> */}
          </div>

          {/* Content Side */}
          <div>
            <span className="inline-block text-accent font-semibold tracking-wide uppercase text-sm mb-4">
              Our Story
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-6">
              More Than Just a <span className="text-accent">Cafe</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              BrewBatter started with a simple dream: to create a space where great coffee meets delicious food, where friends gather, and where every visit feels like coming home. From our signature lattes to our crispy momos, we pour love into everything we serve.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
