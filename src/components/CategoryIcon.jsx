import React from 'react';
import {
  Sprout,
  FlaskConical,
  SprayCan,
  Users,
  Fuel,
  Tractor,
  Droplets,
  Wheat,
  Truck,
  Tag,
  Landmark,
  TrendingUp,
  ShoppingCart,
  Zap,
  HeartPulse,
  GraduationCap,
  Bike,
  Home,
  ShoppingBag,
  Sparkles,
  Wallet
} from 'lucide-react';

const ICON_MAP = {
  Sprout,
  FlaskConical,
  SprayCan,
  Users,
  Fuel,
  Tractor,
  Droplets,
  Wheat,
  Truck,
  Tag,
  Landmark,
  TrendingUp,
  ShoppingCart,
  Zap,
  HeartPulse,
  GraduationCap,
  Bike,
  Home,
  ShoppingBag,
  Sparkles,
  Wallet
};

export default function CategoryIcon({ name, size = 20 }) {
  const IconComp = ICON_MAP[name] || Tag;
  return <IconComp size={size} strokeWidth={2.2} />;
}
