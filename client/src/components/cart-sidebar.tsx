import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { Link } from "wouter";

export default function CartSidebar() {
  const { 
    items, 
    updateQuantity, 
    removeItem, 
    getSubtotal, 
    getTax, 
    getDeliveryFee, 
    getTotal 
  } = useCartStore();

  if (items.length === 0) {
    return (
      <Card className="p-6 sticky top-20">
        <h4 className="text-xl font-semibold text-food-dark mb-4">Your Order</h4>
        <p className="text-gray-500 text-center py-8">Your cart is empty</p>
      </Card>
    );
  }

  return (
    <Card className="p-6 sticky top-20">
      <h4 className="text-xl font-semibold text-food-dark mb-4">Your Order</h4>
      
      <div className="space-y-4 mb-6">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between items-center pb-4 border-b border-gray-100">
            <div className="flex-1">
              <h6 className="font-medium text-food-dark">{item.name}</h6>
              <div className="flex items-center space-x-2 mt-1">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="w-8 h-8 p-0"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  <Minus className="w-3 h-3" />
                </Button>
                <span className="w-8 text-center">{item.quantity}</span>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="w-8 h-8 p-0"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  <Plus className="w-3 h-3" />
                </Button>
                <Button 
                  size="sm" 
                  variant="ghost" 
                  className="w-8 h-8 p-0 text-red-500 hover:text-red-700"
                  onClick={() => removeItem(item.id)}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </div>
            <span className="font-semibold text-food-dark">
              ${(item.price * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      {/* Order Summary */}
      <div className="border-t border-gray-200 pt-4 space-y-2">
        <div className="flex justify-between">
          <span className="text-gray-600">Subtotal</span>
          <span>${getSubtotal().toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Delivery Fee</span>
          <span>${getDeliveryFee().toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Tax</span>
          <span>${getTax().toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-semibold text-lg border-t border-gray-200 pt-2">
          <span>Total</span>
          <span>${getTotal().toFixed(2)}</span>
        </div>
      </div>

      <Link href="/checkout">
        <Button className="w-full bg-primary text-white font-semibold mt-6 hover:bg-primary/90">
          Proceed to Checkout
        </Button>
      </Link>
    </Card>
  );
}
