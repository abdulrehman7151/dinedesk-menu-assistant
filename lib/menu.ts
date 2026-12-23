export interface MenuItem {
  id: string;
  name: string;
  category: "Starters" | "Mains" | "Grill" | "Desserts" | "Drinks";
  price: number; // PKR
  description: string;
  tags: string[]; // spicy, vegetarian, gluten-free, chef-special, kids
  calories: number;
  prepMinutes: number;
}

export const MENU: MenuItem[] = [
  { id: "samosa-chaat", name: "Samosa Chaat", category: "Starters", price: 450, description: "Crushed samosa, chickpeas, yogurt, tamarind and mint chutneys.", tags: ["vegetarian", "spicy"], calories: 420, prepMinutes: 10 },
  { id: "chicken-wings", name: "Smoky Chicken Wings", category: "Starters", price: 750, description: "Char-grilled wings tossed in house smoky chilli glaze.", tags: ["spicy", "gluten-free"], calories: 540, prepMinutes: 15 },
  { id: "garden-salad", name: "Garden Salad", category: "Starters", price: 550, description: "Seasonal greens, cucumber, olives, lemon-olive dressing.", tags: ["vegetarian", "gluten-free"], calories: 180, prepMinutes: 8 },
  { id: "chicken-karahi", name: "Chicken Karahi (Half)", category: "Mains", price: 1650, description: "Wok-tossed chicken, tomatoes, green chillies, ginger. Serves 2.", tags: ["spicy", "chef-special", "gluten-free"], calories: 890, prepMinutes: 25 },
  { id: "beef-nihari", name: "Beef Nihari", category: "Mains", price: 1150, description: "Slow-cooked beef shank in rich spiced gravy, served with naan.", tags: ["chef-special"], calories: 760, prepMinutes: 15 },
  { id: "daal-makhani", name: "Daal Makhani", category: "Mains", price: 650, description: "Black lentils simmered overnight with butter and cream.", tags: ["vegetarian", "gluten-free"], calories: 480, prepMinutes: 12 },
  { id: "veg-biryani", name: "Vegetable Biryani", category: "Mains", price: 600, description: "Layered basmati, seasonal vegetables, raita on the side.", tags: ["vegetarian", "spicy"], calories: 620, prepMinutes: 18 },
  { id: "chicken-biryani", name: "Chicken Biryani", category: "Mains", price: 750, description: "Sindhi-style, potatoes, whole spices, raita and salad.", tags: ["spicy"], calories: 710, prepMinutes: 18 },
  { id: "seekh-kebab", name: "Beef Seekh Kebab (4 pc)", category: "Grill", price: 950, description: "Hand-minced beef, green chilli, coriander, charcoal grilled.", tags: ["spicy", "gluten-free"], calories: 580, prepMinutes: 20 },
  { id: "malai-boti", name: "Chicken Malai Boti", category: "Grill", price: 1050, description: "Cream-cheese marinated chicken cubes, mild and smoky.", tags: ["kids", "gluten-free"], calories: 520, prepMinutes: 20 },
  { id: "grilled-fish", name: "Grilled Fish Fillet", category: "Grill", price: 1450, description: "Lemon-herb fish, grilled vegetables, garlic butter.", tags: ["gluten-free"], calories: 460, prepMinutes: 22 },
  { id: "gulab-jamun", name: "Gulab Jamun (4 pc)", category: "Desserts", price: 400, description: "Warm milk dumplings in cardamom syrup.", tags: ["vegetarian", "kids"], calories: 380, prepMinutes: 5 },
  { id: "kulfa", name: "Kulfa Falooda", category: "Desserts", price: 550, description: "Traditional kulfa, vermicelli, rose syrup, pistachio.", tags: ["vegetarian"], calories: 450, prepMinutes: 8 },
  { id: "mint-margarita", name: "Mint Margarita", category: "Drinks", price: 350, description: "Mint, lemon, soda. Zero proof, full refresh.", tags: ["vegetarian", "gluten-free", "kids"], calories: 120, prepMinutes: 5 },
  { id: "sweet-lassi", name: "Sweet Lassi", category: "Drinks", price: 300, description: "Thick yogurt lassi, lightly sweetened.", tags: ["vegetarian", "kids"], calories: 260, prepMinutes: 5 },
];

export const CATEGORIES = ["All", "Starters", "Mains", "Grill", "Desserts", "Drinks"] as const;

export function searchMenu(query: string, maxPrice?: number, tag?: string): MenuItem[] {
  const q = query.toLowerCase().trim();
  return MENU.filter((item) => {
    const haystack = `${item.name} ${item.category} ${item.description} ${item.tags.join(" ")}`.toLowerCase();
    const matchesQuery = !q || q.split(/\s+/).some((word) => haystack.includes(word));
    const matchesPrice = maxPrice === undefined || item.price <= maxPrice;
    const matchesTag = !tag || item.tags.includes(tag.toLowerCase());
    return matchesQuery && matchesPrice && matchesTag;
  });
}
