import { useState } from 'react';
import { ScanMode } from './components/ScanMode';
import { BinMode } from './components/BinMode';
import { MapView } from './components/MapView';
import { RewardsStore } from './components/RewardsStore';
import { Badge } from './components/ui/badge';
import { Avatar, AvatarFallback } from './components/ui/avatar';
import { Scan, QrCode, Map, Gift, Coins, Bell, User } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('scan');
  const [points, setPoints] = useState(245); // Mock user points

  const addPoints = (newPoints: number) => {
    setPoints(prev => prev + newPoints);
  };

  const spendPoints = (amount: number) => {
    setPoints(prev => Math.max(0, prev - amount));
  };

  const tabs = [
    { id: 'scan', label: 'Scan', icon: Scan },
    { id: 'bin', label: 'Bin', icon: QrCode },
    { id: 'map', label: 'Map', icon: Map },
    { id: 'rewards', label: 'Rewards', icon: Gift },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'scan':
        return <ScanMode onPointsEarned={addPoints} />;
      case 'bin':
        return <BinMode onPointsEarned={addPoints} />;
      case 'map':
        return <MapView />;
      case 'rewards':
        return <RewardsStore points={points} onSpendPoints={spendPoints} />;
      default:
        return <ScanMode onPointsEarned={addPoints} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-emerald-50 flex flex-col">
      {/* Modern Header */}
      <div className="relative bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        
        <div className="relative px-6 py-4 safe-area-inset-top">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-white/20 text-white text-xs">
                  <User className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-lg font-semibold">EcoScan</h1>
                <p className="text-xs text-green-100">Help save our planet</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-3 py-1.5">
                <Coins className="w-4 h-4 text-yellow-300" />
                <span className="text-sm font-medium">{points}</span>
              </div>
              <div className="relative">
                <Bell className="w-5 h-5 text-white/80" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content with safe area */}
      <div className="flex-1 overflow-hidden">
        <motion.div 
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="h-full overflow-y-auto px-4 pt-6 pb-24"
        >
          {renderContent()}
        </motion.div>
      </div>

      {/* Modern Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-gray-200/50 safe-area-inset-bottom">
        <div className="flex items-center justify-around px-4 py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex flex-col items-center gap-1 p-2 rounded-lg min-w-0 flex-1"
                whileTap={{ scale: 0.95 }}
              >
                <div className={`relative p-2 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 shadow-lg' 
                    : 'bg-transparent'
                }`}>
                  <Icon className={`w-5 h-5 transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-gray-500'
                  }`} />
                  
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl"
                      style={{ zIndex: -1 }}
                    />
                  )}
                </div>
                
                <span className={`text-xs font-medium transition-colors duration-200 ${
                  isActive ? 'text-green-600' : 'text-gray-500'
                }`}>
                  {tab.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}