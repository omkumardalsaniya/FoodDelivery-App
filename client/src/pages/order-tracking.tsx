import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import { Clock, CheckCircle, Truck, MapPin, Phone } from "lucide-react";
import { Link } from "wouter";
import Navbar from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Order } from "@shared/schema";

const statusSteps = [
  { key: "confirmed", label: "Order Confirmed", icon: CheckCircle },
  { key: "preparing", label: "Preparing Your Order", icon: Clock },
  { key: "out_for_delivery", label: "Out for Delivery", icon: Truck },
  { key: "delivered", label: "Delivered", icon: CheckCircle },
];

export default function OrderTracking() {
  const params = useParams();
  const orderId = params.id;

  const { data: order, isLoading } = useQuery<Order>({
    queryKey: [`/api/orders/${orderId}`],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-food-light">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="space-y-6">
            <Skeleton className="h-8 w-64" />
            <Card className="p-6">
              <div className="space-y-4">
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-24 w-full" />
              </div>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-food-light">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card className="p-8 text-center">
            <h2 className="text-2xl font-bold text-food-dark mb-4">Order not found</h2>
            <p className="text-gray-600 mb-6">The order you're looking for doesn't exist.</p>
            <Link href="/">
              <Button className="bg-primary text-white hover:bg-primary/90">
                Back to Home
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    );
  }

  const currentStepIndex = statusSteps.findIndex(step => step.key === order.status);
  const orderItems = JSON.parse(order.items);

  return (
    <div className="min-h-screen bg-food-light">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-food-dark mb-2">Order Tracking</h2>
          <p className="text-gray-600">Track your delicious order in real-time</p>
        </div>

        <div className="space-y-6">
          {/* Order Info Card */}
          <Card className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold text-food-dark">Order #{order.id.slice(-8)}</h3>
                <p className="text-gray-600">Placed on {new Date(order.createdAt!).toLocaleString()}</p>
              </div>
              <Badge 
                variant={order.status === 'delivered' ? 'default' : 'secondary'}
                className="bg-accent text-white"
              >
                {order.status === 'confirmed' && 'Confirmed'}
                {order.status === 'preparing' && 'Preparing'}
                {order.status === 'out_for_delivery' && 'Out for Delivery'}
                {order.status === 'delivered' && 'Delivered'}
              </Badge>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2" />
                <span>Estimated: {order.estimatedDelivery}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                <span>Delivery to: {order.customerAddress.split(',')[0]}</span>
              </div>
              <div className="flex items-center">
                <span className="font-semibold">Total: ${order.total}</span>
              </div>
            </div>
          </Card>

          {/* Progress Timeline */}
          <Card className="p-6">
            <h4 className="text-lg font-semibold text-food-dark mb-6">Order Progress</h4>
            
            <div className="space-y-6">
              {statusSteps.map((step, index) => {
                const isCompleted = index <= currentStepIndex;
                const isCurrent = index === currentStepIndex;
                const Icon = step.icon;
                
                return (
                  <div key={step.key} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                      isCompleted 
                        ? 'bg-accent text-white' 
                        : isCurrent 
                          ? 'bg-secondary text-white' 
                          : 'bg-gray-300 text-gray-500'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    
                    <div className="flex-1">
                      <p className={`font-medium ${
                        isCompleted || isCurrent ? 'text-food-dark' : 'text-gray-500'
                      }`}>
                        {step.label}
                      </p>
                      {isCurrent && (
                        <p className="text-sm text-gray-500">
                          {index === 0 && "Your order has been confirmed"}
                          {index === 1 && "The restaurant is preparing your order"}
                          {index === 2 && "Your driver is on the way"}
                          {index === 3 && "Your order has been delivered"}
                        </p>
                      )}
                    </div>
                    
                    {isCompleted && (
                      <div className="text-sm text-gray-500">
                        {index === 0 && new Date().toLocaleTimeString()}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Delivery Driver Info (only show when out for delivery) */}
          {order.status === 'out_for_delivery' && (
            <Card className="p-6">
              <h4 className="text-lg font-semibold text-food-dark mb-4">Your Driver</h4>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100" 
                    alt="Driver Mike Johnson"
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <p className="font-medium text-food-dark">Mike Johnson</p>
                    <p className="text-sm text-gray-600">Your delivery driver</p>
                  </div>
                </div>
                
                <Button size="sm" className="bg-primary text-white hover:bg-primary/90">
                  <Phone className="w-4 h-4 mr-1" />
                  Call Driver
                </Button>
              </div>
            </Card>
          )}

          {/* Order Items */}
          <Card className="p-6">
            <h4 className="text-lg font-semibold text-food-dark mb-4">Order Items</h4>
            
            <div className="space-y-3">
              {orderItems.map((item: any, index: number) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                  <div className="flex items-center">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-12 h-12 rounded-lg object-cover mr-4"
                    />
                    <div>
                      <p className="font-medium text-food-dark">{item.name}</p>
                      <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-medium text-food-dark">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4 mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span>${order.subtotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Delivery Fee</span>
                <span>${order.deliveryFee}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax</span>
                <span>${order.tax}</span>
              </div>
              <div className="flex justify-between font-semibold text-lg border-t border-gray-200 pt-2">
                <span>Total</span>
                <span>${order.total}</span>
              </div>
            </div>
          </Card>

          <div className="text-center">
            <Link href="/">
              <Button className="bg-primary text-white hover:bg-primary/90">
                Order Again
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
