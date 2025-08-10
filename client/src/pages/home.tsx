import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, MapPin } from "lucide-react";
import Navbar from "@/components/navbar";
import CategoryFilter from "@/components/category-filter";
import RestaurantCard from "@/components/restaurant-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Restaurant } from "@shared/schema";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("rating");

  const { data: restaurants, isLoading } = useQuery<Restaurant[]>({
    queryKey: ["/api/restaurants"],
  });

  const filteredRestaurants = restaurants?.filter(restaurant => {
    if (searchQuery && !restaurant.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    // For now, we'll just show all restaurants regardless of category
    // In a real app, you'd filter by category based on restaurant cuisine
    return true;
  }).sort((a, b) => {
    switch (sortBy) {
      case "rating":
        return parseFloat(b.rating) - parseFloat(a.rating);
      case "delivery-time":
        return parseInt(a.deliveryTime) - parseInt(b.deliveryTime);
      case "delivery-fee":
        return parseFloat(a.deliveryFee) - parseFloat(b.deliveryFee);
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-food-light">
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero-gradient py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Delicious Food, Delivered Fast
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Order from your favorite restaurants and get fresh food delivered right to your door in 30 minutes or less.
              </p>
              
              {/* Search Bar */}
              <div className="bg-white rounded-xl p-2 flex items-center shadow-lg">
                <MapPin className="text-gray-400 ml-4 w-5 h-5" />
                <Input 
                  type="text" 
                  placeholder="Enter your delivery address" 
                  className="flex-1 border-none focus:ring-0 text-gray-700"
                  defaultValue="123 Main St, New York, NY"
                />
                <Button 
                  className="bg-primary text-white hover:bg-primary/90"
                  onClick={() => {}}
                >
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <div className="hidden md:block">
              <img 
                src="https://pixabay.com/get/g538736074f0d9afcae15ef7109d36038a1f2cfdb3a40c1d82aa3a8d3ae180ef602d07f9832565af0a78fe19f0508e1283c75eabbf128c2d7243b194e33c235ad_1280.jpg" 
                alt="Delicious pizza and food spread" 
                className="rounded-xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <CategoryFilter 
        onCategorySelect={setSelectedCategory}
        selectedCategory={selectedCategory}
      />

      {/* Restaurant Listings */}
      <section className="py-12 bg-food-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-bold text-food-dark">Popular Restaurants</h3>
            <div className="flex items-center space-x-4">
              <div className="hidden md:block">
                <Input
                  type="text"
                  placeholder="Search restaurants..."
                  className="w-64"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Sort by Rating</SelectItem>
                  <SelectItem value="delivery-time">Delivery Time</SelectItem>
                  <SelectItem value="delivery-fee">Delivery Fee</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <Skeleton className="w-full h-48" />
                  <div className="p-6 space-y-3">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRestaurants?.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-food-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-xl font-bold text-primary mb-4">FoodieExpress</h4>
              <p className="text-gray-300 mb-4">
                Delicious food delivered fast to your doorstep. Order from your favorite restaurants today!
              </p>
            </div>
            
            <div>
              <h5 className="font-semibold mb-4">Quick Links</h5>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-primary">Restaurants</a></li>
                <li><a href="#" className="hover:text-primary">Categories</a></li>
                <li><a href="#" className="hover:text-primary">Track Order</a></li>
                <li><a href="#" className="hover:text-primary">Help Center</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-semibold mb-4">Support</h5>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-primary">Contact Us</a></li>
                <li><a href="#" className="hover:text-primary">FAQ</a></li>
                <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-semibold mb-4">Download App</h5>
              <p className="text-gray-300 mb-4">Get the FoodieExpress mobile app</p>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2024 FoodieExpress. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
