import mongoose from "mongoose";

const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  cuisine: { type: String, required: true },
  image: { type: String, required: true },
  rating: { type: Number, required: true },
  deliveryTime: { type: String, required: true },
  deliveryFee: { type: Number, required: true },
  specialOffer: { type: String },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Restaurant", restaurantSchema);
