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
      { id: "cat1", name: "Pizza", image: "https://pixabay.com/get/gff2ad332d939b51dd8c4b863511cec6f5f2c4ccefa13283d1e4eec40f12616d25531f1f8171daebf87feceabb851b3e75702bf7dd56ccaed8da77c389727aa47_1280.jpg", slug: "pizza" },
      { id: "cat2", name: "Burgers", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=150", slug: "burgers" },
      { id: "cat3", name: "Sushi", image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=150", slug: "sushi" },
      { id: "cat4", name: "Mexican", image: "https://pixabay.com/get/g24f49d3268187d440e8d2473382f0009df223904ce8b4dab33b8db53c10652cd1c2380082ca5ba366b65d5fd32fb8c61131cb796c260af6c986709a1ce56d9f4_1280.jpg", slug: "mexican" },
      { id: "cat5", name: "Desserts", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=150", slug: "desserts" },
      { id: "cat6", name: "Healthy", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=150", slug: "healthy" },
    ];

    categories.forEach(category => this.categories.set(category.id, category));

    // Seed restaurants
    const restaurants: Restaurant[] = [
      {
        id: "rest1",
        name: "Mario's Italian Kitchen",
        cuisine: "Italian • Pizza • Pasta",
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.8",
        deliveryTime: "25-35 min",
        deliveryFee: "2.99",
        specialOffer: "Free delivery on orders over $30",
        isActive: true,
      },
      {
        id: "rest2",
        name: "Tokyo Sushi Bar",
        cuisine: "Japanese • Sushi • Asian",
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.6",
        deliveryTime: "30-40 min",
        deliveryFee: "3.99",
        specialOffer: "20% off first order",
        isActive: true,
      },
      {
        id: "rest3",
        name: "Burger Palace",
        cuisine: "American • Burgers • Fast Food",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.7",
        deliveryTime: "15-25 min",
        deliveryFee: "1.99",
        specialOffer: "Buy 2 get 1 free on sides",
        isActive: true,
      },
    ];

    restaurants.forEach(restaurant => this.restaurants.set(restaurant.id, restaurant));

    // Seed menu items
    const menuItems: MenuItem[] = [
      // Mario's Italian Kitchen
      {
        id: "item1",
        restaurantId: "rest1",
        name: "Garlic Bread",
        description: "Fresh baked bread with garlic butter and herbs",
        price: "6.99",
        category: "Appetizers",
        image: "https://pixabay.com/get/g4e0cecad200b13f1bce0320fa4ac49e717ce3a51d8e8d020c19a477f556cd4ae9be7a59b8359c9b0d23fb7e7c2d1df41ed7f9c2651cfd7c55213c1f5a59cdcfd_1280.jpg",
        isAvailable: true,
      },
      {
        id: "item2",
        restaurantId: "rest1",
        name: "Margherita Pizza",
        description: "Classic pizza with fresh mozzarella, tomatoes, and basil",
        price: "18.99",
        category: "Main Dishes",
        image: "https://pixabay.com/get/gd3d619b6727698f01c050e46e6d25908374c2bc8d858c46fdaa909aae92599d2400a48dfa1afdaf0ded8623088c7f6fd011e239168e88e0165de3f626af43a7d_1280.jpg",
        isAvailable: true,
      },
      {
        id: "item3",
        restaurantId: "rest1",
        name: "Chicken Alfredo",
        description: "Creamy alfredo sauce with grilled chicken over fettuccine",
        price: "22.99",
        category: "Main Dishes",
        image: "https://pixabay.com/get/g541a6dca68303c13880a62c515085afd80f035d22cc5d50c5235253e92c51f3a5f6fde091c596e805f308b82ef831739607f4386f6adff781dc391eee93b696b_1280.jpg",
        isAvailable: true,
      },
      // Tokyo Sushi Bar
      {
        id: "item4",
        restaurantId: "rest2",
        name: "California Roll",
        description: "Fresh crab, avocado, and cucumber wrapped in nori and rice",
        price: "12.99",
        category: "Sushi Rolls",
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        isAvailable: true,
      },
      {
        id: "item5",
        restaurantId: "rest2",
        name: "Salmon Teriyaki",
        description: "Grilled salmon glazed with teriyaki sauce, served with rice",
        price: "24.99",
        category: "Main Dishes",
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        isAvailable: true,
      },
      // Burger Palace
      {
        id: "item6",
        restaurantId: "rest3",
        name: "Classic Cheeseburger",
        description: "Beef patty with cheese, lettuce, tomato, and our special sauce",
        price: "14.99",
        category: "Burgers",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        isAvailable: true,
      },
      {
        id: "item7",
        restaurantId: "rest3",
        name: "Crispy Fries",
        description: "Golden crispy french fries seasoned with sea salt",
        price: "5.99",
        category: "Sides",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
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
