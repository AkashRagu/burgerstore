import { type User, type InsertUser, type MenuItem, type InsertMenuItem, type ContactSubmission, type InsertContactSubmission } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Menu items
  getMenuItems(): Promise<MenuItem[]>;
  getMenuItemsByCategory(category: string): Promise<MenuItem[]>;
  getFeaturedMenuItems(): Promise<MenuItem[]>;
  getMenuItem(id: string): Promise<MenuItem | undefined>;
  createMenuItem(item: InsertMenuItem): Promise<MenuItem>;
  
  // Contact submissions
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private menuItems: Map<string, MenuItem>;
  private contactSubmissions: Map<string, ContactSubmission>;

  constructor() {
    this.users = new Map();
    this.menuItems = new Map();
    this.contactSubmissions = new Map();
    
    // Initialize with some menu items
    this.initializeMenuItems();
  }

  private initializeMenuItems() {
    const items: Omit<MenuItem, 'id'>[] = [
      // Featured Burgers
      {
        name: "Palace Classic",
        description: "Our signature beef patty with aged cheddar, crispy bacon, lettuce, tomato, and our secret sauce",
        price: "14.99",
        category: "burgers",
        imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        featured: 1
      },
      {
        name: "Triple Cheese Deluxe",
        description: "Three premium cheeses melted to perfection with caramelized onions and truffle aioli",
        price: "16.99",
        category: "burgers",
        imageUrl: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        featured: 1
      },
      {
        name: "BBQ Smokehouse",
        description: "Smoky BBQ sauce, crispy onion rings, and pulled pork on our juicy beef patty",
        price: "17.99",
        category: "burgers",
        imageUrl: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        featured: 1
      },
      // Regular Burgers
      {
        name: "Classic Beef",
        description: "Fresh ground beef, lettuce, tomato, onion, pickles",
        price: "12.99",
        category: "burgers",
        imageUrl: "https://images.unsplash.com/photo-1551782450-17144efb9c50?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        featured: 0
      },
      {
        name: "Chicken Supreme",
        description: "Grilled chicken breast, avocado, swiss cheese",
        price: "13.99",
        category: "burgers",
        imageUrl: "https://images.unsplash.com/photo-1520072959219-c595dc870360?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        featured: 0
      },
      {
        name: "Veggie Delight",
        description: "Plant-based patty, mushrooms, peppers, hummus",
        price: "11.99",
        category: "burgers",
        imageUrl: "https://images.unsplash.com/photo-1525059696034-4967a729002e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        featured: 0
      },
      // Sides
      {
        name: "Classic Fries",
        description: "Golden crispy fries seasoned to perfection",
        price: "4.99",
        category: "sides",
        imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
        featured: 0
      },
      {
        name: "Onion Rings",
        description: "Crispy beer-battered onion rings",
        price: "5.99",
        category: "sides",
        imageUrl: "https://images.unsplash.com/photo-1639024471283-03518883512d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
        featured: 0
      },
      {
        name: "Buffalo Wings",
        description: "Spicy buffalo wings with celery and ranch",
        price: "8.99",
        category: "sides",
        imageUrl: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
        featured: 0
      },
      {
        name: "Loaded Nachos",
        description: "Tortilla chips with cheese, jalapeños, and sour cream",
        price: "7.99",
        category: "sides",
        imageUrl: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
        featured: 0
      },
      // Beverages
      {
        name: "Soft Drinks",
        description: "Coca-Cola, Pepsi, Sprite, and more",
        price: "2.99",
        category: "beverages",
        imageUrl: "https://images.unsplash.com/photo-1437418747212-8d9709afab22?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
        featured: 0
      },
      {
        name: "Coffee",
        description: "Freshly brewed premium coffee",
        price: "3.49",
        category: "beverages",
        imageUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
        featured: 0
      },
      {
        name: "Craft Beer",
        description: "Local craft beer selection",
        price: "5.99",
        category: "beverages",
        imageUrl: "https://images.unsplash.com/photo-1608270586620-248524c67de9?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
        featured: 0
      },
      {
        name: "Milkshakes",
        description: "Vanilla, chocolate, or strawberry",
        price: "4.99",
        category: "beverages",
        imageUrl: "https://images.unsplash.com/photo-1541544181051-e46607bc22a4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
        featured: 0
      },
      {
        name: "Fresh Juice",
        description: "Orange, apple, or cranberry",
        price: "3.99",
        category: "beverages",
        imageUrl: "https://images.unsplash.com/photo-1613478223719-2ab802602423?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
        featured: 0
      },
      {
        name: "Water",
        description: "Still or sparkling water",
        price: "1.99",
        category: "beverages",
        imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
        featured: 0
      }
    ];

    items.forEach(item => {
      const id = randomUUID();
      this.menuItems.set(id, { ...item, id });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getMenuItems(): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values());
  }

  async getMenuItemsByCategory(category: string): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values()).filter(item => item.category === category);
  }

  async getFeaturedMenuItems(): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values()).filter(item => item.featured === 1);
  }

  async getMenuItem(id: string): Promise<MenuItem | undefined> {
    return this.menuItems.get(id);
  }

  async createMenuItem(insertItem: InsertMenuItem): Promise<MenuItem> {
    const id = randomUUID();
    const item: MenuItem = { ...insertItem, id };
    this.menuItems.set(id, item);
    return item;
  }

  async createContactSubmission(insertSubmission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = randomUUID();
    const submission: ContactSubmission = { 
      ...insertSubmission, 
      id,
      submittedAt: new Date().toISOString()
    };
    this.contactSubmissions.set(id, submission);
    return submission;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values());
  }
}

export const storage = new MemStorage();
