import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { QrCode, Camera, CheckCircle, XCircle, Play, Award, Scan, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { motion } from 'motion/react';

interface BinModeProps {
  onPointsEarned: (points: number) => void;
}

type BinModeStep = 'scan-qr' | 'scan-items' | 'verify-item' | 'record-disposal' | 'complete';

interface BinSession {
  binId: string;
  binLocation: string;
  itemVerified: boolean;
  disposalRecorded: boolean;
  pointsEarned: number;
  scannedItems: ScannedItem[];
}

interface ScannedItem {
  id: string;
  name: string;
  recyclable: boolean;
  points: number;
  plasticType: string;
  timestamp: Date;
}

// Mock recyclable items for scanning demo
const mockScannableItems = [
  { name: "Plastic Water Bottle", recyclable: true, points: 15, plasticType: "PET #1" },
  { name: "Yogurt Container", recyclable: true, points: 8, plasticType: "PP #5" },
  { name: "Soda Bottle", recyclable: true, points: 12, plasticType: "PET #1" },
  { name: "Food Container", recyclable: true, points: 10, plasticType: "PP #5" },
  { name: "Plastic Bag", recyclable: false, points: 0, plasticType: "LDPE #4" },
  { name: "Milk Jug", recyclable: true, points: 18, plasticType: "HDPE #2" },
];

export function BinMode({ onPointsEarned }: BinModeProps) {
  const [currentStep, setCurrentStep] = useState<BinModeStep>('scan-qr');
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [session, setSession] = useState<BinSession | null>(null);
  const [isScanningItem, setIsScanningItem] = useState(false);

  const startQRScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    
    const progressInterval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          // Mock QR scan result
          const mockSession: BinSession = {
            binId: 'BIN-MS-001',
            binLocation: 'Main Street Recycling Center',
            itemVerified: false,
            disposalRecorded: false,
            pointsEarned: 0,
            scannedItems: []
          };
          setSession(mockSession);
          setCurrentStep('scan-items');
          setIsScanning(false);
          toast.success('Recycling bin connected!');
          return 100;
        }
        return prev + 15;
      });
    }, 150);
  };

  const scanItem = () => {
    setIsScanningItem(true);
    setScanProgress(0);
    
    const progressInterval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          // Generate random item from mock data
          const randomItem = mockScannableItems[Math.floor(Math.random() * mockScannableItems.length)];
          const newItem: ScannedItem = {
            id: `item-${Date.now()}`,
            name: randomItem.name,
            recyclable: randomItem.recyclable,
            points: randomItem.points,
            plasticType: randomItem.plasticType,
            timestamp: new Date()
          };
          
          if (session) {
            setSession({
              ...session,
              scannedItems: [...session.scannedItems, newItem]
            });
            
            if (newItem.recyclable) {
              toast.success(`${newItem.name} - Recyclable! +${newItem.points} pts`);
            } else {
              toast.error(`${newItem.name} - Not recyclable in this bin`);
            }
          }
          
          setIsScanningItem(false);
          setScanProgress(0);
          return 100;
        }
        return prev + 8;
      });
    }, 80);
  };

  const removeScannedItem = (itemId: string) => {
    if (session) {
      setSession({
        ...session,
        scannedItems: session.scannedItems.filter(item => item.id !== itemId)
      });
      toast.success('Item removed from list');
    }
  };

  const proceedToVerification = () => {
    if (session && session.scannedItems.length > 0) {
      setCurrentStep('verify-item');
      toast.success('Items ready for disposal verification');
    } else {
      toast.error('Please scan at least one item first');
    }
  };

  const verifyItem = () => {
    setIsScanning(true);
    setScanProgress(0);
    
    const progressInterval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          if (session) {
            setSession({
              ...session,
              itemVerified: true
            });
            setCurrentStep('record-disposal');
            setIsScanning(false);
            toast.success('Items verified for disposal!');
          }
          return 100;
        }
        return prev + 12;
      });
    }, 120);
  };

  const recordDisposal = () => {
    setIsScanning(true);
    setScanProgress(0);
    
    const progressInterval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          // Calculate total points from scanned recyclable items
          const recyclableItems = session?.scannedItems.filter(item => item.recyclable) || [];
          const totalItemPoints = recyclableItems.reduce((sum, item) => sum + item.points, 0);
          const bonusPoints = 10; // Bonus for proper disposal verification
          const pointsAwarded = totalItemPoints + bonusPoints;
          
          if (session) {
            setSession({
              ...session,
              disposalRecorded: true,
              pointsEarned: pointsAwarded
            });
            onPointsEarned(pointsAwarded);
            setCurrentStep('complete');
            setIsScanning(false);
            toast.success(`Recycling complete! +${pointsAwarded} points total`);
          }
          return 100;
        }
        return prev + 8;
      });
    }, 100);
  };

  const resetSession = () => {
    setCurrentStep('scan-qr');
    setSession(null);
    setIsScanning(false);
    setIsScanningItem(false);
    setScanProgress(0);
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 'scan-qr': return 'Scan Bin QR Code';
      case 'scan-items': return 'Scan Your Items';
      case 'verify-item': return 'Verify Items';
      case 'record-disposal': return 'Record Disposal';
      case 'complete': return 'Recycling Complete';
      default: return '';
    }
  };

  const getStepDescription = () => {
    switch (currentStep) {
      case 'scan-qr': return 'Scan the QR code on the recycling bin to start a session';
      case 'scan-items': return 'Scan each item you want to recycle to verify recyclability';
      case 'verify-item': return 'Hold all your recyclable items in view for final verification';
      case 'record-disposal': return 'Film yourself disposing items into the bin';
      case 'complete': return 'Great job! Your recycling has been recorded';
      default: return '';
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-gray-900">Bin Mode</h2>
        <p className="text-gray-600">
          Verify and record your recycling for extra rewards
        </p>
      </div>

      {/* Modern Progress Indicator */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-gray-700">Progress</span>
          <span className="text-sm font-bold text-green-600">
            {currentStep === 'scan-qr' && 'Step 1/4'}
            {currentStep === 'scan-items' && 'Step 2/4'}
            {currentStep === 'verify-item' && 'Step 3/4'}
            {currentStep === 'record-disposal' && 'Step 4/4'}
            {currentStep === 'complete' && 'Complete! 🎉'}
          </span>
        </div>
        
        <div className="relative">
          <Progress 
            value={
              currentStep === 'scan-qr' ? 20 :
              currentStep === 'scan-items' ? 40 :
              currentStep === 'verify-item' ? 60 :
              currentStep === 'record-disposal' ? 80 :
              100
            }
            className="h-3 bg-gray-100"
          />
          
          {/* Step indicators */}
          <div className="flex justify-between mt-3">
            {['Connect', 'Scan', 'Verify', 'Record'].map((step, index) => {
              const stepNumber = index + 1;
              const isCompleted = 
                (currentStep === 'scan-items' && stepNumber <= 1) ||
                (currentStep === 'verify-item' && stepNumber <= 2) ||
                (currentStep === 'record-disposal' && stepNumber <= 3) ||
                (currentStep === 'complete' && stepNumber <= 4);
              const isCurrent = 
                (currentStep === 'scan-qr' && stepNumber === 1) ||
                (currentStep === 'scan-items' && stepNumber === 2) ||
                (currentStep === 'verify-item' && stepNumber === 3) ||
                (currentStep === 'record-disposal' && stepNumber === 4);
                
              return (
                <div key={step} className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                    isCompleted 
                      ? 'bg-green-500 text-white' 
                      : isCurrent 
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}>
                    {isCompleted ? '✓' : stepNumber}
                  </div>
                  <span className="text-xs text-gray-500 mt-1">{step}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modern Camera Interface */}
      <motion.div
        key={currentStep}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden"
      >
        <div className="p-6 pb-4">
          <div className="flex items-center gap-3 mb-4">
            {currentStep === 'complete' ? (
              <div className="p-2 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl">
                <Award className="w-6 h-6 text-green-600" />
              </div>
            ) : currentStep === 'scan-qr' ? (
              <div className="p-2 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl">
                <QrCode className="w-6 h-6 text-blue-600" />
              </div>
            ) : currentStep === 'scan-items' ? (
              <div className="p-2 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl">
                <Scan className="w-6 h-6 text-green-600" />
              </div>
            ) : (
              <div className="p-2 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl">
                <Camera className="w-6 h-6 text-purple-600" />
              </div>
            )}
            
            <div>
              <h3 className="text-lg font-bold text-gray-900">{getStepTitle()}</h3>
              <p className="text-sm text-gray-600">{getStepDescription()}</p>
            </div>
          </div>
        </div>

        {/* Enhanced Camera View */}
        <div className="relative aspect-[4/3] bg-gradient-to-br from-gray-900 to-gray-700 mx-6 rounded-2xl overflow-hidden">
          {/* Scanning overlay */}
          {(isScanning || isScanningItem) && (
            <div className="absolute inset-0 z-10">
              <motion.div
                className="absolute inset-x-4 h-0.5 bg-gradient-to-r from-transparent via-green-400 to-transparent"
                animate={{ 
                  top: ["15%", "85%", "15%"] 
                }}
                transition={{ 
                  duration: 1.5, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              />
            </div>
          )}
          
          <div className="absolute inset-0 flex items-center justify-center">
            {(isScanning || isScanningItem) ? (
              <motion.div 
                className="text-center space-y-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <motion.div
                  animate={{ 
                    rotate: (currentStep === 'scan-qr' || currentStep === 'scan-items') ? 360 : 0,
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    rotate: { duration: 2, repeat: Infinity, ease: "linear" },
                    scale: { duration: 1, repeat: Infinity }
                  }}
                >
                  {currentStep === 'scan-qr' ? (
                    <QrCode className="w-16 h-16 mx-auto text-blue-400" />
                  ) : currentStep === 'scan-items' ? (
                    <Scan className="w-16 h-16 mx-auto text-green-400" />
                  ) : currentStep === 'verify-item' ? (
                    <Camera className="w-16 h-16 mx-auto text-purple-400" />
                  ) : (
                    <Play className="w-16 h-16 mx-auto text-red-400" />
                  )}
                </motion.div>
                
                <div className="space-y-3">
                  <p className="text-white font-medium">
                    {currentStep === 'scan-qr' && '📱 Scanning QR code...'}
                    {currentStep === 'scan-items' && '♻️ Scanning item...'}
                    {currentStep === 'verify-item' && '🔍 Verifying items...'}
                    {currentStep === 'record-disposal' && '🎥 Recording disposal...'}
                  </p>
                  <div className="w-48 mx-auto">
                    <Progress value={scanProgress} className="h-2 bg-white/20" />
                  </div>
                </div>
              </motion.div>
            ) : currentStep === 'complete' ? (
              <motion.div 
                className="text-center space-y-4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", duration: 0.6 }}
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.6, repeat: 3 }}
                >
                  <CheckCircle className="w-20 h-20 mx-auto text-green-400" />
                </motion.div>
                <p className="text-green-300 font-semibold text-lg">Mission Complete! 🎉</p>
              </motion.div>
            ) : (
              <div className="text-center space-y-4">
                <div className="relative">
                  {currentStep === 'scan-qr' ? (
                    <QrCode className="w-16 h-16 mx-auto text-white/60" />
                  ) : currentStep === 'scan-items' ? (
                    <Scan className="w-16 h-16 mx-auto text-white/60" />
                  ) : (
                    <Camera className="w-16 h-16 mx-auto text-white/60" />
                  )}
                  <motion.div
                    className="absolute -inset-6 border-2 border-white/30 rounded-2xl"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
                <p className="text-white/80">
                  {currentStep === 'scan-qr' && '📱 Point at QR code'}
                  {currentStep === 'scan-items' && '♻️ Scan each item'}
                  {currentStep === 'verify-item' && '🔍 Show your items'}
                  {currentStep === 'record-disposal' && '🎥 Film disposal'}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Session Info */}
        {session && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-6 mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <div>
                  <p className="font-semibold text-blue-700">Connected Bin</p>
                  <p className="text-sm text-blue-600">{session.binLocation}</p>
                  <p className="text-xs text-blue-500 font-mono">ID: {session.binId}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <div className={`w-3 h-3 rounded-full transition-colors ${
                  session.itemVerified ? 'bg-green-500' : 'bg-gray-300'
                }`} />
                <div className={`w-3 h-3 rounded-full transition-colors ${
                  session.disposalRecorded ? 'bg-green-500' : 'bg-gray-300'
                }`} />
              </div>
            </div>
          </motion.div>
        )}

        {/* Scanned Items List (only for scan-items step) */}
        {currentStep === 'scan-items' && session && session.scannedItems.length > 0 && (
          <div className="mx-6 mb-6 space-y-3">
            <h4 className="text-sm font-semibold text-gray-700">Scanned Items ({session.scannedItems.length})</h4>
            <div className="max-h-32 overflow-y-auto space-y-2">
              {session.scannedItems.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex items-center justify-between p-3 rounded-xl border ${
                    item.recyclable 
                      ? 'bg-green-50 border-green-200' 
                      : 'bg-red-50 border-red-200'
                  }`}
                >
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.plasticType}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.recyclable ? (
                      <Badge className="bg-green-100 text-green-700 text-xs">
                        +{item.points} pts
                      </Badge>
                    ) : (
                      <Badge className="bg-red-100 text-red-700 text-xs">
                        Not recyclable
                      </Badge>
                    )}
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => removeScannedItem(item.id)}
                      className="h-6 w-6 p-0 text-gray-400 hover:text-red-500"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="p-6 space-y-4">
          {currentStep === 'scan-qr' && (
            <Button 
              onClick={startQRScan}
              disabled={isScanning}
              className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 shadow-lg"
              size="lg"
            >
              {isScanning ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="mr-3"
                >
                  <QrCode className="w-6 h-6" />
                </motion.div>
              ) : (
                <QrCode className="w-6 h-6 mr-3" />
              )}
              {isScanning ? "Scanning QR Code..." : "Scan QR Code"}
            </Button>
          )}

          {currentStep === 'scan-items' && (
            <div className="space-y-3">
              <Button 
                onClick={scanItem}
                disabled={isScanningItem}
                className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 shadow-lg"
                size="lg"
              >
                {isScanningItem ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="mr-3"
                  >
                    <Scan className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <Plus className="w-6 h-6 mr-3" />
                )}
                {isScanningItem ? "Scanning Item..." : "Scan Another Item"}
              </Button>
              
              {session && session.scannedItems.length > 0 && (
                <Button 
                  onClick={proceedToVerification}
                  variant="outline"
                  className="w-full h-12 border-2 border-blue-500 text-blue-600 hover:bg-blue-50"
                  size="lg"
                >
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Continue with {session.scannedItems.filter(item => item.recyclable).length} Items
                </Button>
              )}
            </div>
          )}

          {currentStep === 'verify-item' && (
            <Button 
              onClick={verifyItem}
              disabled={isScanning}
              className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-lg"
              size="lg"
            >
              {isScanning ? (
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="mr-3"
                >
                  <Camera className="w-6 h-6" />
                </motion.div>
              ) : (
                <Camera className="w-6 h-6 mr-3" />
              )}
              {isScanning ? "Verifying Items..." : "Verify All Items"}
            </Button>
          )}

          {currentStep === 'record-disposal' && (
            <Button 
              onClick={recordDisposal}
              disabled={isScanning}
              className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 shadow-lg"
              size="lg"
            >
              {isScanning ? (
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="mr-3"
                >
                  <Play className="w-6 h-6" />
                </motion.div>
              ) : (
                <Play className="w-6 h-6 mr-3" />
              )}
              {isScanning ? "Recording..." : "Start Recording"}
            </Button>
          )}

          {currentStep === 'complete' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4"
            >
              <div className="text-center p-6 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.2 }}
                >
                  <Award className="w-12 h-12 mx-auto text-green-500 mb-3" />
                </motion.div>
                <motion.div 
                  className="space-y-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <p className="text-xl font-bold text-green-700">
                    +{session?.pointsEarned} Points Earned! 🎉
                  </p>
                  {session && (
                    <p className="text-sm text-green-600">
                      {session.scannedItems.filter(item => item.recyclable).length} items recycled successfully
                    </p>
                  )}
                  <p className="text-green-600">
                    Thank you for making a difference!
                  </p>
                </motion.div>
              </div>
              <Button 
                onClick={resetSession} 
                className="w-full h-12 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800" 
                variant="outline"
              >
                Start New Session
              </Button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}