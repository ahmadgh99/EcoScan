import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Dialog, DialogContent } from './ui/dialog';
import { Camera, Scan, CheckCircle, XCircle, MapPin, Navigation, X, Coins } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { motion, AnimatePresence } from 'motion/react';

interface ScanModeProps {
  onPointsEarned: (points: number) => void;
}

interface ScanResult {
  item: string;
  recyclable: boolean;
  plasticType: string;
  points: number;
  description: string;
  nearestBin: string;
  scanMethod: 'barcode' | 'ai' | 'web';
}

// Mock scan results for demo
const mockResults: ScanResult[] = [
  {
    item: "Coca-Cola Bottle (500ml)",
    recyclable: true,
    plasticType: "PET #1",
    points: 15,
    description: "Clear PET bottles are highly recyclable and valuable for creating new bottles and clothing.",
    nearestBin: "Main Street Recycling Center - 0.3 miles",
    scanMethod: 'barcode'
  },
  {
    item: "Yogurt Container",
    recyclable: true,
    plasticType: "PP #5",
    points: 8,
    description: "Polypropylene containers are recyclable. Please rinse before recycling.",
    nearestBin: "Park Avenue Bin - 0.5 miles",
    scanMethod: 'ai'
  },
  {
    item: "Plastic Bag",
    recyclable: false,
    plasticType: "LDPE #4",
    points: 0,
    description: "Plastic bags cannot be recycled in regular bins. Take to special collection points at grocery stores.",
    nearestBin: "Grocery Store Collection - 1.2 miles",
    scanMethod: 'web'
  }
];

export function ScanMode({ onPointsEarned }: ScanModeProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [scanProgress, setScanProgress] = useState(0);
  const [showResultModal, setShowResultModal] = useState(false);

  const startScan = () => {
    setIsScanning(true);
    setScanResult(null);
    setScanProgress(0);
    
    // Simulate scanning process with progress
    const progressInterval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          // Simulate random result
          const result = mockResults[Math.floor(Math.random() * mockResults.length)];
          setScanResult(result);
          setIsScanning(false);
          setShowResultModal(true);
          
          if (result.recyclable) {
            onPointsEarned(result.points);
          }
          
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const getScanMethodLabel = (method: string) => {
    switch (method) {
      case 'barcode': return 'Barcode Scan';
      case 'ai': return 'AI Recognition';
      case 'web': return 'Web Search';
      default: return 'Unknown';
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-gray-900">Scan to Recycle</h2>
        <p className="text-gray-600">
          Point your camera at any plastic item to discover its recyclability
        </p>
      </div>

      {/* Modern Camera Card */}
      <div className="relative">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          {/* Camera Viewfinder */}
          <div className="relative aspect-[4/3] bg-gradient-to-br from-gray-900 to-gray-700 overflow-hidden">
            {/* Corner brackets */}
            <div className="absolute top-4 left-4 w-6 h-6 border-l-3 border-t-3 border-white/60 rounded-tl-lg"></div>
            <div className="absolute top-4 right-4 w-6 h-6 border-r-3 border-t-3 border-white/60 rounded-tr-lg"></div>
            <div className="absolute bottom-4 left-4 w-6 h-6 border-l-3 border-b-3 border-white/60 rounded-bl-lg"></div>
            <div className="absolute bottom-4 right-4 w-6 h-6 border-r-3 border-b-3 border-white/60 rounded-br-lg"></div>
            
            {/* Scanning animation */}
            {isScanning && (
              <div className="absolute inset-0">
                <motion.div
                  className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-green-400 to-transparent"
                  animate={{ 
                    top: ["10%", "90%", "10%"] 
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                />
              </div>
            )}
            
            <div className="absolute inset-0 flex items-center justify-center">
              {isScanning ? (
                <motion.div 
                  className="text-center space-y-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Scan className="w-16 h-16 mx-auto text-green-400" />
                  </motion.div>
                  <div className="space-y-3">
                    <p className="text-white font-medium">Analyzing item...</p>
                    <div className="w-48 mx-auto">
                      <Progress value={scanProgress} className="h-2 bg-white/20" />
                    </div>
                    <p className="text-xs text-green-200">
                      {scanProgress < 30 && "📊 Scanning barcode..."}
                      {scanProgress >= 30 && scanProgress < 70 && "🤖 Running AI analysis..."}
                      {scanProgress >= 70 && "🔍 Searching database..."}
                    </p>
                  </div>
                </motion.div>
              ) : (
                <div className="text-center space-y-4">
                  <div className="relative">
                    <Camera className="w-16 h-16 mx-auto text-white/60" />
                    <motion.div
                      className="absolute -inset-4 border-2 border-white/30 rounded-full"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                  <p className="text-white/80">Ready to scan</p>
                </div>
              )}
            </div>
          </div>
          
          {/* Camera Controls */}
          <div className="p-6 bg-white">
            <Button 
              onClick={startScan} 
              disabled={isScanning}
              className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 shadow-lg"
              size="lg"
            >
              {isScanning ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="mr-3"
                >
                  <Scan className="w-6 h-6" />
                </motion.div>
              ) : (
                <Scan className="w-6 h-6 mr-3" />
              )}
              {isScanning ? "Scanning..." : "Start Scanning"}
            </Button>
          </div>
        </div>
      </div>

      {/* Scan Result Popup Modal */}
      <Dialog open={showResultModal} onOpenChange={setShowResultModal}>
        <DialogContent className="max-w-md mx-auto p-0 border-0 bg-transparent shadow-none">
          <AnimatePresence>
            {showResultModal && scanResult && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: 20 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden"
              >
                {/* Header */}
                <div className={`p-6 text-center ${
                  scanResult.recyclable 
                    ? 'bg-gradient-to-br from-green-50 to-emerald-50' 
                    : 'bg-gradient-to-br from-red-50 to-orange-50'
                }`}>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2, duration: 0.6 }}
                    className={`w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center ${
                      scanResult.recyclable 
                        ? 'bg-gradient-to-br from-green-500 to-emerald-500' 
                        : 'bg-gradient-to-br from-red-500 to-orange-500'
                    }`}
                  >
                    {scanResult.recyclable ? (
                      <CheckCircle className="w-10 h-10 text-white" />
                    ) : (
                      <XCircle className="w-10 h-10 text-white" />
                    )}
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <h3 className={`text-2xl font-bold mb-2 ${
                      scanResult.recyclable ? 'text-green-700' : 'text-red-700'
                    }`}>
                      {scanResult.recyclable ? '♻️ Recyclable!' : '❌ Not Recyclable'}
                    </h3>
                    <p className={`text-sm font-medium ${
                      scanResult.recyclable ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {scanResult.item}
                    </p>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  {/* Plastic Type */}
                  <div className="text-center">
                    <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200 px-4 py-2">
                      {scanResult.plasticType}
                    </Badge>
                  </div>

                  {/* Points Section */}
                  {scanResult.recyclable ? (
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.4, type: "spring" }}
                      className="text-center p-6 bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-2xl"
                    >
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ delay: 0.6, duration: 0.6, repeat: 2 }}
                      >
                        <Coins className="w-12 h-12 mx-auto text-yellow-500 mb-3" />
                      </motion.div>
                      <p className="text-3xl font-bold text-yellow-600 mb-2">
                        +{scanResult.points}
                      </p>
                      <p className="text-sm font-medium text-yellow-700">
                        Points earned when recycled!
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="text-center p-6 bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200 rounded-2xl"
                    >
                      <XCircle className="w-12 h-12 mx-auto text-red-500 mb-3" />
                      <p className="text-lg font-bold text-red-600 mb-2">
                        0 Points
                      </p>
                      <p className="text-sm font-medium text-red-700">
                        Cannot be recycled in regular bins
                      </p>
                    </motion.div>
                  )}

                  {/* Description */}
                  <div className={`p-4 rounded-xl ${
                    scanResult.recyclable 
                      ? 'bg-green-50 border border-green-200' 
                      : 'bg-red-50 border border-red-200'
                  }`}>
                    <p className={`text-sm leading-relaxed ${
                      scanResult.recyclable ? 'text-green-700' : 'text-red-700'
                    }`}>
                      {scanResult.description}
                    </p>
                  </div>

                  {/* Location Info */}
                  <div className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-200 rounded-xl">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-blue-700">Nearest Drop-off</p>
                      <p className="text-xs text-blue-600">{scanResult.nearestBin}</p>
                    </div>
                    <Button 
                      size="sm" 
                      className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-3 py-1"
                    >
                      <Navigation className="w-3 h-3 mr-1" />
                      Go
                    </Button>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="p-6 pt-0 space-y-3">
                  <Button 
                    onClick={() => setShowResultModal(false)}
                    className={`w-full h-12 font-semibold ${
                      scanResult.recyclable 
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600' 
                        : 'bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700'
                    }`}
                  >
                    {scanResult.recyclable ? 'Great! Continue Scanning' : 'Got it, Continue Scanning'}
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    onClick={() => setShowResultModal(false)}
                    className="w-full h-10 text-gray-600 border-gray-200 hover:bg-gray-50"
                  >
                    Close
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>
    </div>
  );
}