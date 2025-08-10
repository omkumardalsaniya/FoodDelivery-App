import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import Navbar from "@/components/navbar";
import MenuItemCard from "@/components/menu-item";
import CartSidebar from "@/components/cart-sidebar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Restaurant, MenuItem } from "@shared/schema";

export default function RestaurantPage() {
  const params = useParams();
  const restaurantId = params.id;

  const { data: restaurant, isLoading: isRestaurantLoading } = useQuery<Restaurant>({
    queryKey: [`/api/restaurants/${restaurantId}`],
  });

  const { data: menuItems, isLoading: isMenuLoading } = useQuery<MenuItem[]>({
    queryKey: [`/api/restaurants/${restaurantId}/menu`],
  });

  if (isRestaurantLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Skeleton className="h-8 w-32 mb-4" />
          <div className="flex items-center space-x-4 mb-8">
            <Skeleton className="w-20 h-20 rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-8 w-64" />
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-4 w-80" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-center text-gray-500">Restaurant not found</p>
        </div>
      </div>
    );
  }

  // Group menu items by category
  const groupedMenuItems = menuItems?.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>) || {};

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Restaurant Header */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="text-primary hover:text-primary/80 mb-4 p-0">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Restaurants
            </Button>
          </Link>
          
          <div className="flex items-center space-x-4 mb-4">
            <img 
              src={restaurant.image} 
              alt={restaurant.name}
              className="w-20 h-20 rounded-xl object-cover"
            />
            <div>
              <h2 className="text-3xl font-bold text-food-dark">{restaurant.name}</h2>
              <p className="text-gray-600">{restaurant.cuisine}</p>
              <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                <span>{restaurant.rating} ★ (120+ reviews)</span>
                <span>{restaurant.deliveryTime}</span>
                <span>${restaurant.deliveryFee} delivery</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Menu Items */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-semibold text-food-dark mb-6">Menu</h3>
            
            {isMenuLoading ? (
              <div className="space-y-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="bg-food-light rounded-xl p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-5 w-48" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-20" />
                      </div>
                      <Skeleton className="w-16 h-16 rounded-lg ml-3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-8">
                {Object.entries(groupedMenuItems).map(([category, items]) => (
                  <div key={category} className="mb-8">
                    <h4 className="text-xl font-semibold text-food-dark mb-4">{category}</h4>
                    <div className="space-y-4">
                      {items.map((item) => (
                        <MenuItemCard key={item.id} menuItem={item} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart Sidebar */}
          <div className="lg:col-span-1">
            <CartSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
