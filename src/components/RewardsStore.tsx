import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Gift, ShoppingCart, Coffee, Utensils, Shirt, Fuel, Coins, Check, Star } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { motion } from 'motion/react';

interface RewardsStoreProps {
  points: number;
  onSpendPoints: (amount: number) => void;
}

interface Coupon {
  id: string;
  title: string;
  description: string;
  points: number;
  value: string;
  category: 'food' | 'shopping' | 'transport' | 'clothing';
  brand: string;
  expiresIn: string;
  icon: React.ReactNode;
}

const mockCoupons: Coupon[] = [
  {
    id: 'COFFEE-001',
    title: 'Free Coffee',
    description: 'Get a free medium coffee at participating locations',
    points: 50,
    value: '$4.99',
    category: 'food',
    brand: 'Local Cafe',
    expiresIn: '30 days',
    icon: <Coffee className="w-5 h-5" />
  },
  {
    id: 'MEAL-002',
    title: '20% Off Meal',
    description: 'Save 20% on any meal order over $15',
    points: 75,
    value: 'Up to $10',
    category: 'food',
    brand: 'Green Eats',
    expiresIn: '60 days',
    icon: <Utensils className="w-5 h-5" />
  },
  {
    id: 'SHOP-003',
    title: '$10 Store Credit',
    description: 'Store credit for eco-friendly products',
    points: 100,
    value: '$10.00',
    category: 'shopping',
    brand: 'EcoStore',
    expiresIn: '90 days',
    icon: <ShoppingCart className="w-5 h-5" />
  },
  {
    id: 'SHIRT-004',
    title: '15% Off Clothing',
    description: 'Discount on sustainable clothing items',
    points: 120,
    value: 'Up to $25',
    category: 'clothing',
    brand: 'Sustainable Fashion',
    expiresIn: '45 days',
    icon: <Shirt className="w-5 h-5" />
  },
  {
    id: 'BUS-005',
    title: 'Free Bus Ride',
    description: 'One free public transport ride',
    points: 40,
    value: '$2.50',
    category: 'transport',
    brand: 'City Transit',
    expiresIn: '7 days',
    icon: <Fuel className="w-5 h-5" />
  },
  {
    id: 'MEAL-006',
    title: 'Free Smoothie',
    description: 'Any size smoothie at participating juice bars',
    points: 60,
    value: '$6.99',
    category: 'food',
    brand: 'Fresh Juice Co',
    expiresIn: '21 days',
    icon: <Coffee className="w-5 h-5" />
  }
];

const pointMilestones = [
  { points: 100, reward: 'Bronze Status', unlocked: true },
  { points: 500, reward: 'Silver Status', unlocked: false },
  { points: 1000, reward: 'Gold Status', unlocked: false },
  { points: 2000, reward: 'Platinum Status', unlocked: false }
];

export function RewardsStore({ points, onSpendPoints }: RewardsStoreProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [purchasedCoupons, setPurchasedCoupons] = useState<string[]>([]);

  const categories = [
    { id: 'all', label: 'All', icon: <Gift className="w-4 h-4" /> },
    { id: 'food', label: 'Food', icon: <Coffee className="w-4 h-4" /> },
    { id: 'shopping', label: 'Shopping', icon: <ShoppingCart className="w-4 h-4" /> },
    { id: 'clothing', label: 'Clothing', icon: <Shirt className="w-4 h-4" /> },
    { id: 'transport', label: 'Transport', icon: <Fuel className="w-4 h-4" /> }
  ];

  const filteredCoupons = selectedCategory === 'all' 
    ? mockCoupons 
    : mockCoupons.filter(coupon => coupon.category === selectedCategory);

  const purchaseCoupon = (coupon: Coupon) => {
    if (points >= coupon.points) {
      onSpendPoints(coupon.points);
      setPurchasedCoupons(prev => [...prev, coupon.id]);
      toast.success(`Coupon purchased! ${coupon.title}`);
    } else {
      toast.error(`Insufficient points. Need ${coupon.points - points} more points.`);
    }
  };

  const nextMilestone = pointMilestones.find(m => points < m.points);
  const progressToNext = nextMilestone 
    ? (points / nextMilestone.points) * 100 
    : 100;

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-gray-900">Rewards Store</h2>
        <p className="text-gray-600">
          Spend your eco-points on sustainable rewards
        </p>
      </div>

      {/* Enhanced Points Summary */}
      <div className="bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 rounded-3xl shadow-xl border border-orange-100 overflow-hidden">
        <div className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl">
              <Coins className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Your Balance</h3>
              <p className="text-sm text-gray-600">Ready to spend</p>
            </div>
          </div>
          
          <div className="text-center mb-6">
            <motion.div 
              className="text-5xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent"
              key={points}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", duration: 0.5 }}
            >
              {points}
            </motion.div>
            <p className="text-sm text-gray-600 font-medium">EcoPoints Available</p>
          </div>

          {nextMilestone && (
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">Next Reward Tier</span>
                <Badge className="bg-purple-100 text-purple-700 border-purple-200">
                  {nextMilestone.reward}
                </Badge>
              </div>
              <Progress value={progressToNext} className="h-3" />
              <div className="flex justify-between text-xs text-gray-500">
                <span>{points} points</span>
                <span>{nextMilestone.points} points</span>
              </div>
              <p className="text-xs text-center text-gray-500">
                {nextMilestone.points - points} more points to unlock {nextMilestone.reward}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Modern Category Filter */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all whitespace-nowrap ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              whileTap={{ scale: 0.95 }}
            >
              {category.icon}
              {category.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Modern Coupon Grid */}
      <div className="space-y-4">
        {filteredCoupons.map((coupon, index) => {
          const isPurchased = purchasedCoupons.includes(coupon.id);
          const canAfford = points >= coupon.points;

          return (
            <motion.div
              key={coupon.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden ${
                isPurchased ? 'opacity-60' : 'hover:shadow-xl transition-shadow'
              }`}
            >
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-2xl ${
                    coupon.category === 'food' ? 'bg-orange-100' :
                    coupon.category === 'shopping' ? 'bg-blue-100' :
                    coupon.category === 'clothing' ? 'bg-purple-100' :
                    'bg-green-100'
                  }`}>
                    {coupon.icon}
                  </div>
                  
                  <div className="flex-1 space-y-3">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{coupon.title}</h3>
                      <p className="text-sm text-gray-600">{coupon.description}</p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">
                        {coupon.brand}
                      </Badge>
                      <span className="text-xs text-gray-500">
                        ⏰ Expires in {coupon.expiresIn}
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-right space-y-3">
                    <div>
                      <p className="text-xl font-bold text-green-600">{coupon.value}</p>
                      <div className="flex items-center gap-1">
                        <Coins className="w-3 h-3 text-yellow-500" />
                        <span className="text-sm font-medium text-gray-700">{coupon.points} pts</span>
                      </div>
                    </div>
                    
                    <Button
                      disabled={!canAfford || isPurchased}
                      onClick={() => purchaseCoupon(coupon)}
                      className={`w-24 h-10 ${
                        isPurchased 
                          ? 'bg-green-500 hover:bg-green-500' 
                          : canAfford
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600'
                          : 'bg-gray-300 hover:bg-gray-300'
                      }`}
                    >
                      {isPurchased ? (
                        <Check className="w-4 h-4" />
                      ) : canAfford ? (
                        'Buy Now'
                      ) : (
                        'Locked'
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredCoupons.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-100 p-12 text-center"
        >
          <div className="space-y-4">
            <div className="relative">
              <Gift className="w-16 h-16 mx-auto text-gray-300" />
              <motion.div
                className="absolute -inset-4 border-2 border-gray-200 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
            </div>
            <div>
              <p className="text-lg font-medium text-gray-600">No rewards found</p>
              <p className="text-sm text-gray-500">Try selecting a different category</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Enhanced Milestones */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="p-6 pb-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl">
              <Star className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Status Milestones</h3>
              <p className="text-sm text-gray-600">Unlock exclusive benefits</p>
            </div>
          </div>
          
          <div className="space-y-4">
            {pointMilestones.map((milestone, index) => {
              const isUnlocked = points >= milestone.points;
              
              return (
                <motion.div 
                  key={milestone.points}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${
                    isUnlocked 
                      ? 'bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200' 
                      : 'bg-gray-50 border border-gray-200'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                    isUnlocked 
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg' 
                      : 'bg-gray-300 text-gray-600'
                  }`}>
                    {isUnlocked ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", delay: 0.2 }}
                      >
                        <Check className="w-5 h-5" />
                      </motion.div>
                    ) : (
                      <Star className="w-5 h-5" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <p className="font-bold text-gray-900">{milestone.reward}</p>
                    <div className="flex items-center gap-2">
                      <Coins className="w-3 h-3 text-yellow-500" />
                      <span className="text-sm text-gray-600">{milestone.points} points required</span>
                    </div>
                  </div>
                  
                  {isUnlocked && (
                    <Badge className="bg-green-100 text-green-700 border-green-200 font-medium">
                      ✅ Unlocked
                    </Badge>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}