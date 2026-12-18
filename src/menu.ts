type Category = {
  title: string;
  sizes: string[];
  items: { name: string; prices: number[]; note?: string }[];
};

export const menu: Category[][] = [
  [
    {
      title: "Combos",
      sizes: ["Price"],
      items: [
        { name: "Burger Combo", prices: [129], note: "Burger + fries" },
        { name: "Variety Box", prices: [189], note: "1 crispy chicken burger + 3 chicken momos + 3 chicken nuggets + 4 chicken popcorn + regular fries" },
        { name: "Pizza Combo", prices: [220], note: "Chicken pizza + burger" },
        { name: "Hunger Box", prices: [270], note: "Chicken pizza + 2 burgers" },
        { name: "Double Burger Box", prices: [269], note: "2 crispy chicken burgers + 6 chicken momos + regular fries + 250 ml cold coffee" },
        { name: "Chicken Feast", prices: [279], note: "Momos + nuggets + fries" },
        { name: "Friends Combo", prices: [299], note: "Pizza + fries + momos + 2 mojitos" },
        { name: "Double Burger + Momos", prices: [269], note: "2 burgers + 6 momos + fries + cold coffee" },
      ],
    },
    {
      title: "Pizza",
      sizes: ["Price"],
      items: [
        { name: "Smoky Chicken Pizza", prices: [130] },
        { name: "Chicken Tikka Pizza", prices: [130] },
        { name: "Chicken Peri-Peri Pizza", prices: [160] },
        { name: "Chicken BBQ Cheese Pizza", prices: [160] },
        { name: "Chicken Loaded Pizza", prices: [180] },
        { name: "Corn Cheese Pizza", prices: [110] },
        { name: "Veg. Mozzarella Cheese", prices: [120] },
        { name: "Veggie Deluxe Pizza", prices: [140] },
      ],
    },
    {
      title: "Burgers & Zingers",
      sizes: ["Price"],
      items: [
        { name: "Crispy Chicken Burger", prices: [90] },
        { name: "Cheese Chicken Burger", prices: [100] },
        { name: "Loaded Crunch Burger", prices: [149] },
        { name: "Original Zinger Burger", prices: [110] },
        { name: "Cheese Zinger Burger", prices: [130] },
        { name: "Double Zinger Burger", prices: [160] },
        { name: "Classic Veg. Burger", prices: [90] },
        { name: "Korean Bun", prices: [129] },
      ],
    },
    {
      title: "Fries",
      sizes: ["Price"],
      items: [
        { name: "Regular Fries", prices: [49] },
        { name: "Large Fries", prices: [79] },
        { name: "Peri Peri Fries", prices: [99] },
        { name: "Peri Peri Loaded Fries", prices: [120] },
        { name: "Smoky BBQ Loaded Fries", prices: [120] },
        { name: "Tandoori Loaded Fries", prices: [130] },
        { name: "Zinger Chicken Loaded Fries", prices: [160] },
      ],
    },
    {
      title: "Momos · 6 pcs",
      sizes: ["Price"],
      items: [
        { name: "Classic Veg. Momos", prices: [100] },
        { name: "Classic Chicken Momos", prices: [100] },
        { name: "Classic Crunch Momos", prices: [110] },
        { name: "Peri Peri Crunch Momos", prices: [120] },
        { name: "Fiery Crunch Momos", prices: [120] },
        { name: "Smoky Tandoori Momos", prices: [130] },
        { name: "Cheesy Tandoori Loaded Momos", prices: [140] },
      ],
    },
    {
      title: "Nuggets & Popcorn",
      sizes: ["Price"],
      items: [
        { name: "Classic Chicken Nuggets", prices: [100], note: "6 pcs" },
        { name: "Peri-Peri Chicken Nuggets", prices: [110], note: "6 pcs" },
        { name: "Smoky Garlic Chicken Nuggets", prices: [120], note: "6 pcs" },
        { name: "Classic Chicken Popcorn", prices: [100], note: "12 pcs" },
        { name: "Peri-Peri Chicken Popcorn", prices: [110], note: "12 pcs" },
        { name: "Smoky Garlic Chicken Popcorn", prices: [120], note: "12 pcs" },
        { name: "Crispy Chicken Fingers", prices: [100], note: "4 pcs" },
      ],
    },
    {
      title: "Cheese Balls · 6 pcs",
      sizes: ["Price"],
      items: [
        { name: "Classic Cheese Balls", prices: [120] },
        { name: "Peri-Peri Cheese Balls", prices: [130] },
        { name: "Smoky Garlic Cheese Balls", prices: [130] },
      ],
    },
  ],
  [
    {
      title: "Waffles",
      sizes: ["Regular (2 pcs)","Full (4 pcs)"],
      items: [
        { name: "Dark Chocolate", prices: [119,200] },
        { name: "Milk Chocolate", prices: [119,200] },
        { name: "White Chocolate", prices: [119,200] },
        { name: "Nutella Waffle", prices: [150,270] },
        { name: "Biscoff Waffle", prices: [150,270] },
        { name: "KitKat Crunch", prices: [129,239] },
        { name: "Nutella Kit-Kat", prices: [169,300] },
        { name: "Biscoff Crunch", prices: [169,300] },
      ],
    },
    {
      title: "Brownie & Desserts",
      sizes: ["Price"],
      items: [
        { name: "Warm Chocolate Brownie", prices: [89] },
        { name: "Warm Chocolava Cake", prices: [89] },
      ],
    },
    {
      title: "Bowl Cake",
      sizes: ["Regular","Large"],
      items: [
        { name: "Oreo Overloaded", prices: [120,150] },
        { name: "KitKat Crunch", prices: [120,150] },
        { name: "White Choco Dream", prices: [120,150] },
        { name: "Milk Choco Melt", prices: [120,150] },
        { name: "Dark Choco Bliss", prices: [120,150] },
      ],
    },
    {
      title: "Milkshakes",
      sizes: ["Price"],
      items: [
        { name: "Chocolate", prices: [110] },
        { name: "Oreo", prices: [110] },
        { name: "Butterscotch", prices: [110] },
        { name: "Strawberry", prices: [110] },
      ],
    },
    {
      title: "Frappes",
      sizes: ["Price"],
      items: [
        { name: "Chocolate Frappe", prices: [130] },
        { name: "Oreo Frappe", prices: [130] },
        { name: "Coffee Frappe", prices: [130] },
        { name: "Tiramisu Frappe", prices: [130] },
      ],
    },
    {
      title: "Mojito",
      sizes: ["Regular","Large"],
      items: [
        { name: "Mint", prices: [60,80] },
        { name: "Strawberry", prices: [60,80] },
        { name: "Green Apple", prices: [60,80] },
        { name: "Blue Curacao", prices: [60,80] },
      ],
    },
    {
      title: "Cold Coffee",
      sizes: ["Price"],
      items: [
        { name: "Instant Cold Coffee", prices: [50] },
        { name: "Classic Cold Coffee", prices: [100] },
      ],
    },
  ],
];
