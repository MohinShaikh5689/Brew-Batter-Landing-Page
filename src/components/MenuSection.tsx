import { Coffee, IceCream, Sandwich, GlassWater } from "lucide-react";
import coffeeImg from "@/assets/coffee.jpg";
import mocktailsImg from "@/assets/mocktails.jpg";
import momosImg from "@/assets/momos.jpg";
import friesImg from "@/assets/fries.jpg";
import milkshakesImg from "@/assets/milkshakes.jpg";
import wafflesImg from "@/assets/waffles.jpg";
import pancakesImg from "@/assets/pancakes.jpg";
import icecreamImg from "@/assets/icecream.jpg";

const menuCategories = [
  {
    title: "Hot & Cold Coffee",
    description: "Artisan brews crafted with premium beans",
    image: coffeeImg,
    icon: Coffee,
    items: ["Espresso", "Latte", "Cappuccino", "Cold Brew", "Iced Mocha"],
  },
  {
    title: "Mocktails & Slush",
    description: "Refreshing drinks to cool you down",
    image: mocktailsImg,
    icon: GlassWater,
    items: ["Virgin Mojito", "Blue Lagoon", "Fruit Punch", "Mango Slush"],
  },
  {
    title: "Momos",
    description: "Steamed or fried with spicy chutneys",
    image: momosImg,
    icon: Sandwich,
    items: ["Veg Momos", "Chicken Momos", "Paneer Momos", "Tandoori Momos"],
  },
  {
    title: "Fries & Snacks",
    description: "Crispy, golden, and irresistible",
    image: friesImg,
    icon: Sandwich,
    items: ["Classic Fries", "Peri Peri Fries", "Cheese Loaded Fries"],
  },
  {
    title: "Milkshakes",
    description: "Thick, creamy, and indulgent",
    image: milkshakesImg,
    icon: GlassWater,
    items: ["Chocolate", "Strawberry", "Oreo", "Butterscotch", "Vanilla"],
  },
  {
    title: "Waffles",
    description: "Belgian style with your favorite toppings",
    image: wafflesImg,
    icon: Sandwich,
    items: ["Classic Maple", "Nutella", "Berry Delight", "Ice Cream Waffle"],
  },
  {
    title: "Pancakes",
    description: "Fluffy stacks of morning bliss",
    image: pancakesImg,
    icon: Sandwich,
    items: ["Buttermilk", "Blueberry", "Chocolate Chip", "Banana Walnut"],
  },
  {
    title: "Ice Creams",
    description: "Premium scoops in artisan flavors",
    image: icecreamImg,
    icon: IceCream,
    items: ["Vanilla Bean", "Belgian Chocolate", "Strawberry", "Mango"],
  },
];

const MenuSection = () => {
  return (
    <section id="menu" className="py-20 md:py-28 bg-warm-gradient">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-accent font-semibold tracking-wide uppercase text-sm mb-4">
            Our Menu
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            Taste the <span className="text-accent">Difference</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From energizing coffees to decadent desserts, every item is crafted with love and the finest ingredients.
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuCategories.map((category, index) => (
            <div
              key={category.title}
              className="group bg-card-gradient rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                    <category.icon className="w-5 h-5 text-accent-foreground" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                  {category.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {category.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {category.items.slice(0, 3).map((item) => (
                    <span
                      key={item}
                      className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                  {category.items.length > 3 && (
                    <span className="text-xs text-muted-foreground">
                      +{category.items.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
