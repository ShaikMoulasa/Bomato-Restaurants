export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  cuisines: string[];
  price: "$" | "$$" | "$$$" | "$$$$";
  location: string;
}

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Osteria Bella",
    image: "/images/italian.png",
    rating: 4.8,
    cuisines: ["Italian", "Pasta", "Wine Bar"],
    price: "$$$",
    location: "North End"
  },
  {
    id: "2",
    name: "Akira Sushi",
    image: "/images/japanese.png",
    rating: 4.9,
    cuisines: ["Japanese", "Sushi", "Omakase"],
    price: "$$$$",
    location: "Downtown"
  },
  {
    id: "3",
    name: "El Camino",
    image: "/images/mexican.png",
    rating: 4.6,
    cuisines: ["Mexican", "Tacos", "Margaritas"],
    price: "$$",
    location: "Mission District"
  },
  {
    id: "4",
    name: "Saffron Palace",
    image: "/images/indian.png",
    rating: 4.7,
    cuisines: ["Indian", "Curry", "Fine Dining"],
    price: "$$$",
    location: "Westside"
  },
  {
    id: "5",
    name: "Route 66 Diner",
    image: "/images/american.png",
    rating: 4.3,
    cuisines: ["American", "Burgers", "Breakfast"],
    price: "$",
    location: "South Blvd"
  },
  {
    id: "6",
    name: "Bangkok Street",
    image: "/images/thai.png",
    rating: 4.5,
    cuisines: ["Thai", "Noodles", "Spicy"],
    price: "$$",
    location: "East Village"
  },
  {
    id: "7",
    name: "Olive & Sea",
    image: "/images/mediterranean.png",
    rating: 4.6,
    cuisines: ["Mediterranean", "Seafood", "Healthy"],
    price: "$$$",
    location: "Waterfront"
  },
  {
    id: "8",
    name: "Golden Dragon",
    image: "/images/chinese.png",
    rating: 4.4,
    cuisines: ["Chinese", "Dim Sum", "Cantonese"],
    price: "$$",
    location: "Chinatown"
  },
  {
    id: "9",
    name: "Le Petit Bistro",
    image: "/images/french.png",
    rating: 4.8,
    cuisines: ["French", "Bakery", "Cafe"],
    price: "$$$",
    location: "Historic District"
  },
  {
    id: "10",
    name: "Seoul Fire",
    image: "/images/korean.png",
    rating: 4.7,
    cuisines: ["Korean", "BBQ", "Grill"],
    price: "$$$",
    location: "K-Town"
  }
];