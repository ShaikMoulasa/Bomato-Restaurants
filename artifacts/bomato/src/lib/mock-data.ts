export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  cuisines: string[];
  price: "$" | "$$" | "$$$" | "$$$$";
  location: string;
  menu: MenuItem[];
}

const menuFor = (prefix: string, items: Array<[string, string, number]>): MenuItem[] =>
  items.map(([name, description, price], i) => ({
    id: `${prefix}-${i + 1}`,
    name,
    description,
    price,
  }));

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Osteria Bella",
    image: "/images/italian.png",
    rating: 4.8,
    cuisines: ["Italian", "Pasta", "Wine Bar"],
    price: "$$$",
    location: "North End",
    menu: menuFor("1", [
      ["Tagliatelle al Ragù", "Hand-cut pasta with slow-braised beef ragù and pecorino", 22],
      ["Burrata Pugliese", "Creamy burrata, heirloom tomatoes, basil oil, sea salt", 16],
      ["Risotto ai Funghi", "Carnaroli rice, wild mushrooms, parmigiano, white truffle oil", 24],
      ["Margherita DOP", "San Marzano tomato, fior di latte, basil, extra virgin olive oil", 18],
      ["Tiramisù della Casa", "Mascarpone, espresso-soaked savoiardi, cocoa", 11],
    ]),
  },
  {
    id: "2",
    name: "Akira Sushi",
    image: "/images/japanese.png",
    rating: 4.9,
    cuisines: ["Japanese", "Sushi", "Omakase"],
    price: "$$$$",
    location: "Downtown",
    menu: menuFor("2", [
      ["Chef's Omakase (10 pc)", "Seasonal nigiri selection chosen by the chef", 85],
      ["Bluefin Tuna Trio", "Akami, chutoro, otoro nigiri", 38],
      ["Salmon Belly Aburi", "Lightly torched salmon belly, yuzu kosho, citrus zest", 22],
      ["Spicy Tuna Roll", "Chopped tuna, scallion, house chili oil, sesame", 16],
      ["Matcha Mochi Ice Cream", "Stone-milled matcha, sweet rice, kuromitsu drizzle", 12],
    ]),
  },
  {
    id: "3",
    name: "El Camino",
    image: "/images/mexican.png",
    rating: 4.6,
    cuisines: ["Mexican", "Tacos", "Margaritas"],
    price: "$$",
    location: "Mission District",
    menu: menuFor("3", [
      ["Al Pastor Tacos (3)", "Marinated pork, pineapple, onion, cilantro, salsa verde", 14],
      ["Carne Asada Plate", "Grilled skirt steak, rice, beans, charred salsa, tortillas", 19],
      ["Elote Loco", "Grilled corn, cotija, lime, chili, crema", 8],
      ["Birria Quesadilla", "Slow-braised beef, melted cheese, consomé for dipping", 16],
      ["Tres Leches", "Three-milk sponge cake, cinnamon, whipped cream", 9],
    ]),
  },
  {
    id: "4",
    name: "Saffron Palace",
    image: "/images/indian.png",
    rating: 4.7,
    cuisines: ["Indian", "Curry", "Fine Dining"],
    price: "$$$",
    location: "Westside",
    menu: menuFor("4", [
      ["Butter Chicken", "Tandoor chicken in tomato fenugreek cream, basmati rice", 21],
      ["Lamb Rogan Josh", "Kashmiri-spiced lamb, yogurt, saffron, slow simmered", 26],
      ["Paneer Tikka Masala", "Charred paneer in spiced tomato gravy", 19],
      ["Garlic Naan", "Tandoor-baked flatbread with garlic and butter", 5],
      ["Mango Kulfi", "Cardamom-perfumed mango ice, pistachio crumble", 9],
    ]),
  },
  {
    id: "5",
    name: "Route 66 Diner",
    image: "/images/american.png",
    rating: 4.3,
    cuisines: ["American", "Burgers", "Breakfast"],
    price: "$",
    location: "South Blvd",
    menu: menuFor("5", [
      ["Classic Cheeseburger", "Smashed beef patty, American cheese, pickles, special sauce", 12],
      ["Buttermilk Pancakes", "Stack of three, whipped butter, warm maple syrup", 10],
      ["Crispy Chicken Sandwich", "Buttermilk chicken, slaw, brioche bun, pickles", 13],
      ["Loaded Fries", "Hand-cut fries, cheese sauce, bacon, scallion", 9],
      ["Old-Fashioned Milkshake", "Vanilla, chocolate, or strawberry, cherry on top", 7],
    ]),
  },
  {
    id: "6",
    name: "Bangkok Street",
    image: "/images/thai.png",
    rating: 4.5,
    cuisines: ["Thai", "Noodles", "Spicy"],
    price: "$$",
    location: "East Village",
    menu: menuFor("6", [
      ["Pad Thai", "Rice noodles, shrimp, peanuts, lime, tamarind", 15],
      ["Green Curry", "Coconut curry, thai basil, eggplant, your choice of protein", 17],
      ["Tom Yum Soup", "Hot and sour broth, lemongrass, mushrooms, shrimp", 13],
      ["Crispy Spring Rolls", "Vegetable spring rolls, sweet chili dipping sauce", 8],
      ["Mango Sticky Rice", "Sweet sticky rice, ripe mango, coconut cream", 9],
    ]),
  },
  {
    id: "7",
    name: "Olive & Sea",
    image: "/images/mediterranean.png",
    rating: 4.6,
    cuisines: ["Mediterranean", "Seafood", "Healthy"],
    price: "$$$",
    location: "Waterfront",
    menu: menuFor("7", [
      ["Grilled Branzino", "Whole fish, lemon, herbs, olive oil, charred lemon", 32],
      ["Lamb Souvlaki", "Marinated skewers, pita, tzatziki, fresh salad", 22],
      ["Mezze Platter", "Hummus, baba ghanoush, tzatziki, olives, warm pita", 18],
      ["Greek Salad", "Tomatoes, cucumber, feta, olives, oregano vinaigrette", 14],
      ["Baklava", "Layered phyllo, walnuts, honey syrup, pistachio", 8],
    ]),
  },
  {
    id: "8",
    name: "Golden Dragon",
    image: "/images/chinese.png",
    rating: 4.4,
    cuisines: ["Chinese", "Dim Sum", "Cantonese"],
    price: "$$",
    location: "Chinatown",
    menu: menuFor("8", [
      ["Har Gow (4 pc)", "Translucent shrimp dumplings, classic dim sum", 9],
      ["Char Siu Bao (3 pc)", "Steamed buns filled with sweet barbecue pork", 8],
      ["Salt & Pepper Squid", "Crispy squid, chili, scallion, garlic", 14],
      ["Cantonese Roast Duck", "Half duck, crispy skin, plum sauce", 26],
      ["Mango Pudding", "Silky mango pudding, evaporated milk", 7],
    ]),
  },
  {
    id: "9",
    name: "Le Petit Bistro",
    image: "/images/french.png",
    rating: 4.8,
    cuisines: ["French", "Bakery", "Cafe"],
    price: "$$$",
    location: "Historic District",
    menu: menuFor("9", [
      ["Steak Frites", "Hanger steak, herb butter, hand-cut fries", 28],
      ["Coq au Vin", "Chicken braised in red wine, mushrooms, pearl onions", 24],
      ["French Onion Soup", "Slow-caramelized onions, gruyère, baguette croutons", 12],
      ["Croissant au Beurre", "Hand-laminated all-butter croissant, baked daily", 5],
      ["Crème Brûlée", "Vanilla bean custard, torched sugar crust", 10],
    ]),
  },
  {
    id: "10",
    name: "Seoul Fire",
    image: "/images/korean.png",
    rating: 4.7,
    cuisines: ["Korean", "BBQ", "Grill"],
    price: "$$$",
    location: "K-Town",
    menu: menuFor("10", [
      ["Galbi Short Ribs", "Marinated bone-in short ribs, grilled tableside", 34],
      ["Bulgogi Bowl", "Marinated ribeye, rice, banchan, sesame, scallion", 19],
      ["Bibimbap", "Mixed rice bowl, vegetables, beef, gochujang, fried egg", 17],
      ["Kimchi Pancake", "Crispy savory pancake, aged kimchi, soy dipping sauce", 12],
      ["Hotteok", "Sweet pan-fried pancake, brown sugar, cinnamon, nuts", 8],
    ]),
  },
];

export function getRestaurant(id: string): Restaurant | undefined {
  return restaurants.find((r) => r.id === id);
}
