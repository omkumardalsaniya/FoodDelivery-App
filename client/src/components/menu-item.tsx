import { MenuItem } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { toast } from "@/hooks/use-toast";

interface MenuItemProps {
  menuItem: MenuItem;
}

export default function MenuItemCard({ menuItem }: MenuItemProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem(
      {
        id: menuItem.id,
        name: menuItem.name,
        price: parseFloat(menuItem.price),
        quantity: 1,
        image: menuItem.image,
        restaurantId: menuItem.restaurantId,
      },
      menuItem.restaurantId
    );
    
    toast({
      title: "Added to cart",
      description: `${menuItem.name} has been added to your cart.`,
    });
  };

  return (
    <Card className="bg-food-light p-4 mb-4">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h5 className="font-semibold text-food-dark mb-1">{menuItem.name}</h5>
          <p className="text-gray-600 text-sm mb-2">{menuItem.description}</p>
          <span className="text-primary font-semibold">${menuItem.price}</span>
        </div>
        
        <div className="flex items-center space-x-3">
          <img 
            src={menuItem.image} 
            alt={menuItem.name}
            className="w-16 h-16 rounded-lg object-cover"
          />
          <Button 
            onClick={handleAddToCart}
            className="bg-primary text-white hover:bg-primary/90"
            size="sm"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
