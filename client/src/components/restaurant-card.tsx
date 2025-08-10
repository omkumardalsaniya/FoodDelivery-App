import { Restaurant } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Clock, Truck, Star } from "lucide-react";
import { Link } from "wouter";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link href={`/restaurant/${restaurant.id}`}>
      <Card className="restaurant-card bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
        <img 
          src={restaurant.image} 
          alt={`${restaurant.name} restaurant`}
          className="w-full h-48 object-cover"
        />
        
        <div className="p-6">
          <div className="flex justify-between items-start mb-2">
            <h4 className="text-xl font-semibold text-food-dark">{restaurant.name}</h4>
            <span className="bg-accent text-white text-xs px-2 py-1 rounded-full flex items-center">
              <Star className="w-3 h-3 mr-1 fill-current" />
              {restaurant.rating}
            </span>
          </div>
          
          <p className="text-gray-600 text-sm mb-3">{restaurant.cuisine}</p>
          
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              {restaurant.deliveryTime}
            </span>
            <span className="flex items-center">
              <Truck className="w-4 h-4 mr-1" />
              ${restaurant.deliveryFee} delivery
            </span>
          </div>
          
          {restaurant.specialOffer && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-sm text-gray-600">{restaurant.specialOffer}</p>
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
}
