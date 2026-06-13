import { type Restaurant, type InsertRestaurant, type MenuItem, type InsertMenuItem, type Order, type InsertOrder, type Category, type InsertCategory } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Restaurants
  getRestaurants(): Promise<Restaurant[]>;
  getRestaurantById(id: string): Promise<Restaurant | undefined>;
  createRestaurant(restaurant: InsertRestaurant): Promise<Restaurant>;
  
  // Menu Items
  getMenuItemsByRestaurantId(restaurantId: string): Promise<MenuItem[]>;
  getMenuItemById(id: string): Promise<MenuItem | undefined>;
  createMenuItem(menuItem: InsertMenuItem): Promise<MenuItem>;
  
  // Orders
  getOrders(): Promise<Order[]>;
  getOrderById(id: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;
  
  // Categories
  getCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
}

export class MemStorage implements IStorage {
  private restaurants: Map<string, Restaurant>;
  private menuItems: Map<string, MenuItem>;
  private orders: Map<string, Order>;
  private categories: Map<string, Category>;

  constructor() {
    this.restaurants = new Map();
    this.menuItems = new Map();
    this.orders = new Map();
    this.categories = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed categories
    const categories: Category[] = [
      { id: "cat1", name: "Indian Dishes", image:"https://cravecookclick.com/wp-content/uploads/2016/04/1-1-min.jpg", slug: "indian" },
      { id: "cat2", name: "Fast Food", image:"https://content.jdmagicbox.com/comp/def_content/fast-food/11-fast-food-8-4u2t5.jpg", slug: "fast-food" },
      { id: "cat3", name: "Desserts", image: "https://belleofthekitchen.com/wp-content/uploads/2024/06/no-bake-oreo-dessert-1-2.jpg", slug: "desserts" },
      { id: "cat4", name: "Healthy", image: "https://shriandsam.com/cdn/shop/articles/Untitled_design_116.png?v=1630749158&width=2240", slug: "healthy" },
    ];

    categories.forEach(category => this.categories.set(category.id, category));

    // Seed restaurants
    const restaurants: Restaurant[] = [
      {
        id: "rest1",
        name: "Milan Kitchen, Jamnagar",
        cuisine: "Indian • Pav Bhaji • Gujarati • Punjabi • Thali",
        image: "https://www.cookwithmanali.com/wp-content/uploads/2018/05/Best-Pav-Bhaji-Recipe.jpg",
        rating: "4.9",
        deliveryTime: "25",
        deliveryFee: "99",
        specialOffer: "Free delivery on orders over 499",
        isActive: true,
      },
      {
        id: "rest2",
        name: "RCB Restaurant & Cafe",
        cuisine: "Cafe • Coffee • Sandwich • Wraps • Cold Drinks",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Stanton_Cafe_and_Bar_in_Brisbane%2C_Queensland_09.jpg/1200px-Stanton_Cafe_and_Bar_in_Brisbane%2C_Queensland_09.jpg",
        rating: "4.7",
        deliveryTime: "30",
        deliveryFee: "79",
        specialOffer: "20% off first order",
        isActive: true,
      },
      {
        id: "rest3",
        name: "Burger Palace",
        cuisine: "American • Burgers • Fast Food",
        image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/41652b66811953.5b22ce329a86a.jpg",
        rating: "4.7",
        deliveryTime: "20",
        deliveryFee: "89",
        specialOffer: "Buy 2 get 1 free on sides",
        isActive: true,
      },
      {
        id: "rest5",
        name: "Sweet Tooth Desserts",
        cuisine: "Desserts • Ice Cream • Shakes",
        image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=1200&auto=format&fit=crop",
        rating: "4.6",
        deliveryTime: "18",
        deliveryFee: "59",
        specialOffer: "Free topping on orders over 299",
        isActive: true,
      },
      {
        id: "rest4",
        name: "Green Bowl Kitchen",
        cuisine: "Healthy • Salads • Bowls • Smoothies",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop",
        rating: "4.8",
        deliveryTime: "22",
        deliveryFee: "69",
        specialOffer: "Free smoothie with salad bowl",
        isActive: true,
      },
    ];

    restaurants.forEach(restaurant => this.restaurants.set(restaurant.id, restaurant));

    // Seed menu items
    const menuItems: MenuItem[] = [
      // Milan Kitchen, jamnagar
      {
        id: "item1",
        restaurantId: "rest1",
        name: "Pav Bhaji",
        description: "Garma garam, chatakedar fresh bhaji!",
        price: "180",
        category: "Main Dishes",
        image: "https://www.cookwithmanali.com/wp-content/uploads/2018/05/Best-Pav-Bhaji-Recipe.jpg",
        isAvailable: true,
      },
      {
        id: "item2",
        restaurantId: "rest1",
        name: "Punjabi Thali",
        description: "A Punjabi thali: 2 sabji, naan, chaas — a taste of Punjab!",
        price: "220",
        category: "Main Dishes",
        image: "https://lh6.googleusercontent.com/proxy/pDzbln7DhS7uICIrnWmNeAwniQ5C375Zw5aWgEBBeZw7V5BSaplMA9Sk2gznfTZ7BNC7fKZE9AMhoVt-oHCthXfqjhlvLrhLP_iBqWHXLlfAsKdpPCk",
        isAvailable: true,
      },
      {
        id: "item3",
        restaurantId: "rest1",
        name: "Gujarati Thali",
        description: "Traditional Gujarati flavors served with love.",
        price: "199",
        category: "Main Dishes",
        image: "https://t3.ftcdn.net/jpg/12/13/10/92/360_F_1213109270_m5jD4GpwZoHd2vtfM9gSpbm6ITnHzvFh.jpg",
        isAvailable: true,
      },
      {
        id: "item3b",
        restaurantId: "rest1",
        name: "Gulab Jamun",
        description: "Soft and warm, dipped in sugar syrup.",
        price: "120",
        category: "Desserts",
        image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?q=80&w=1200&auto=format&fit=crop",
        isAvailable: true,
      },
      // Tokyo Sushi Bar
      {
        id: "item4",
        restaurantId: "rest2",
        name: "Cappuccino",
        description: "Freshly brewed cappuccino with rich foam.",
        price: "120",
        category: "Drinks",
        image: "https://t4.ftcdn.net/jpg/01/16/61/93/360_F_116619399_YA611bKNOW35ffK0OiyuaOcjAgXgKBui.jpg",
        isAvailable: true,
      },
      {
        id: "item5",
        restaurantId: "rest2",
        name: "Paneer Tikka Sandwich",
        description: "Grilled sandwich with paneer tikka and veggies.",
        price: "150",
        category: "Fast Food",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxKbqtjgOMBkxg0YIzm5NF9iELFNQ3_CpA9A&s",
        isAvailable: true,
      },
      {
        id: "item5b",
        restaurantId: "rest2",
        name: "Chocolate Brownie",
        description: "Warm brownie with chocolate chips.",
        price: "130",
        category: "Desserts",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=1200&auto=format&fit=crop",
        isAvailable: true,
      },
      // Burger Palace
      {
        id: "item6",
        restaurantId: "rest3",
        name: "Classic Cheeseburger",
        description: "Beef patty with cheese, lettuce, tomato, and our special sauce",
        price: "80",
        category: "Burgers",
        image: "https://images.themodernproper.com/production/posts/2016/ClassicCheeseBurger_9.jpg?w=960&h=960&q=82&fm=jpg&fit=crop&dm=1749310239&s=603ff206b8a47f03f208a894e0667621",
        isAvailable: true,
      },
      {
        id: "item7",
        restaurantId: "rest3",
        name: "Crispy Fries",
        description: "Golden crispy french fries seasoned with sea salt",
        price: "40",
        category: "Sides",
        image: "https://www.recipetineats.com/tachyon/2022/09/Crispy-Fries_8.jpg",
        isAvailable: true,
      },
      // moved vanilla shake to dessert restaurant below
      
      // Sweet Tooth Desserts (Dessert-focused restaurant)
      {
        id: "item8a",
        restaurantId: "rest5",
        name: "Vanilla Shake",
        description: "Classic vanilla milkshake, thick and creamy",
        price: "90",
        category: "Desserts",
        image: "https://images.unsplash.com/photo-1542444592-1e787c36c7d6?q=80&w=1200&auto=format&fit=crop",
        isAvailable: true,
      },
      {
        id: "item8b",
        restaurantId: "rest5",
        name: "Chocolate Lava Cake",
        description: "Warm molten chocolate cake",
        price: "160",
        category: "Desserts",
        image: "https://images.unsplash.com/photo-1541782814457-5f1e0c1abef6?q=80&w=1200&auto=format&fit=crop",
        isAvailable: true,
      },
      {
        id: "item8c",
        restaurantId: "rest5",
        name: "Strawberry Sundae",
        description: "Strawberry ice-cream with nuts and syrup",
        price: "140",
        category: "Desserts",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=1200&auto=format&fit=crop",
        isAvailable: true,
      },
      // Green Bowl Kitchen
      {
        id: "item9",
        restaurantId: "rest4",
        name: "Quinoa Salad Bowl",
        description: "Quinoa, chickpeas, fresh veggies, light vinaigrette",
        price: "210",
        category: "Healthy",
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=1200&auto=format&fit=crop",
        isAvailable: true,
      },
      {
        id: "item10",
        restaurantId: "rest4",
        name: "Grilled Paneer Bowl",
        description: "High-protein bowl with grilled paneer and veggies",
        price: "240",
        category: "Healthy",
        image: "https://images.unsplash.com/photo-1512621776951-4b87e4fb9400?q=80&w=1200&auto=format&fit=crop",
        isAvailable: true,
      },
      {
        id: "item11",
        restaurantId: "rest4",
        name: "Mango Smoothie",
        description: "Fresh mango smoothie, no added sugar",
        price: "120",
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1497534547324-0ebb3f052e88?q=80&w=1200&auto=format&fit=crop",
        isAvailable: true,
      },
    ];

    menuItems.forEach(item => this.menuItems.set(item.id, item));
  }

  async getRestaurants(): Promise<Restaurant[]> {
    return Array.from(this.restaurants.values()).filter(r => r.isActive);
  }

  async getRestaurantById(id: string): Promise<Restaurant | undefined> {
    return this.restaurants.get(id);
  }

  async createRestaurant(insertRestaurant: InsertRestaurant): Promise<Restaurant> {
    const id = randomUUID();
    const restaurant: Restaurant = { ...insertRestaurant, id, isActive: true };
    this.restaurants.set(id, restaurant);
    return restaurant;
  }

  async getMenuItemsByRestaurantId(restaurantId: string): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values()).filter(
      item => item.restaurantId === restaurantId && item.isAvailable
    );
  }

  async getMenuItemById(id: string): Promise<MenuItem | undefined> {
    return this.menuItems.get(id);
  }

  async createMenuItem(insertMenuItem: InsertMenuItem): Promise<MenuItem> {
    const id = randomUUID();
    const menuItem: MenuItem = { ...insertMenuItem, id, isAvailable: true };
    this.menuItems.set(id, menuItem);
    return menuItem;
  }

  async getOrderById(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = { 
      ...insertOrder, 
      id, 
      status: "confirmed", 
      createdAt: new Date() 
    };
    this.orders.set(id, order);
    return order;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (order) {
      const updatedOrder = { ...order, status };
      this.orders.set(id, updatedOrder);
      return updatedOrder;
    }
    return undefined;
  }

  async getOrders(): Promise<Order[]> {
    return Array.from(this.orders.values());
  }

  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return Array.from(this.categories.values()).find(cat => cat.slug === slug);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = { ...insertCategory, id };
    this.categories.set(id, category);
    return category;
  }
}

export const storage = new MemStorage();
