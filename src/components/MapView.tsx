import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { MapPin, Navigation, Search, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface RecyclingBin {
  id: string;
  name: string;
  address: string;
  distance: number;
  status: 'available' | 'full' | 'maintenance';
  type: 'general' | 'plastic' | 'mixed';
  hours: string;
  lastUpdated: string;
}

const mockBins: RecyclingBin[] = [
  {
    id: 'BIN-MS-001',
    name: 'Main Street Center',
    address: '123 Main Street',
    distance: 0.3,
    status: 'available',
    type: 'mixed',
    hours: '24/7',
    lastUpdated: '2 hours ago'
  },
  {
    id: 'BIN-PA-002',
    name: 'Park Avenue Station',
    address: '456 Park Avenue',
    distance: 0.5,
    status: 'available',
    type: 'plastic',
    hours: '6 AM - 10 PM',
    lastUpdated: '1 hour ago'
  },
  {
    id: 'BIN-SM-003',
    name: 'Shopping Mall',
    address: '789 Commerce Drive',
    distance: 0.8,
    status: 'full',
    type: 'general',
    hours: '9 AM - 9 PM',
    lastUpdated: '30 minutes ago'
  },
  {
    id: 'BIN-CC-004',
    name: 'Community Center',
    address: '321 Community Way',
    distance: 1.2,
    status: 'maintenance',
    type: 'mixed',
    hours: '8 AM - 6 PM',
    lastUpdated: '4 hours ago'
  },
  {
    id: 'BIN-UC-005',
    name: 'University Campus',
    address: '555 College Street',
    distance: 1.5,
    status: 'available',
    type: 'plastic',
    hours: '24/7',
    lastUpdated: '1 hour ago'
  }
];

export function MapView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBin, setSelectedBin] = useState<RecyclingBin | null>(null);

  const filteredBins = mockBins.filter(bin => 
    bin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    bin.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-700 border-green-200';
      case 'full': return 'bg-red-100 text-red-700 border-red-200';
      case 'maintenance': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'available': return <CheckCircle className="w-4 h-4" />;
      case 'full': return <AlertCircle className="w-4 h-4" />;
      case 'maintenance': return <AlertCircle className="w-4 h-4" />;
      default: return <MapPin className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'plastic': return 'bg-blue-100 text-blue-700';
      case 'general': return 'bg-gray-100 text-gray-700';
      case 'mixed': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-gray-900">Find Bins</h2>
        <p className="text-gray-600">
          Locate nearby recycling points and get directions
        </p>
      </div>

      {/* Modern Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 z-10" />
        <Input
          placeholder="Search locations, addresses..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-12 h-14 text-lg bg-white border-gray-200 rounded-2xl shadow-sm focus:shadow-md transition-shadow"
        />
      </div>

      {/* Enhanced Map */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="p-6 pb-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Interactive Map</h3>
            <Badge className="bg-blue-100 text-blue-700 border-blue-200">
              {filteredBins.length} bins nearby
            </Badge>
          </div>
        </div>
        
        <div className="relative aspect-video bg-gradient-to-br from-blue-100 via-green-50 to-emerald-100 mx-6 rounded-2xl overflow-hidden mb-6">
          {/* Map pins animation */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-8 -left-4"
              >
                <MapPin className="w-8 h-8 text-red-500" />
              </motion.div>
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                className="absolute top-4 right-8"
              >
                <MapPin className="w-6 h-6 text-green-500" />
              </motion.div>
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-6 left-12"
              >
                <MapPin className="w-7 h-7 text-blue-500" />
              </motion.div>
              
              <div className="text-center space-y-2">
                <div className="p-4 bg-white/80 backdrop-blur-sm rounded-2xl">
                  <MapPin className="w-12 h-12 mx-auto text-gray-600 mb-2" />
                  <p className="text-sm text-gray-700 font-medium">Live Map View</p>
                  <p className="text-xs text-gray-500">Real-time bin locations</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Bin List */}
      <div className="space-y-4">
        {filteredBins.map((bin, index) => (
          <motion.div
            key={bin.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden cursor-pointer transition-all duration-200 ${
              selectedBin?.id === bin.id ? 'ring-2 ring-blue-500 shadow-xl' : 'hover:shadow-xl'
            }`}
            onClick={() => setSelectedBin(selectedBin?.id === bin.id ? null : bin)}
          >
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2 rounded-xl ${
                      bin.status === 'available' ? 'bg-green-100' : 
                      bin.status === 'full' ? 'bg-red-100' : 'bg-yellow-100'
                    }`}>
                      {getStatusIcon(bin.status)}
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900">{bin.name}</h3>
                      <p className="text-sm text-gray-600">{bin.address}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 mb-3">
                    <Badge variant="outline" className={getTypeColor(bin.type) + " capitalize"}>
                      {bin.type}
                    </Badge>
                    <Badge className={getStatusColor(bin.status) + " capitalize"}>
                      {bin.status}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-6 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span className="font-medium">{bin.distance} miles</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{bin.hours}</span>
                    </div>
                  </div>
                </div>
                
                <Button 
                  size="sm" 
                  className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white shadow-md ml-4"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  <Navigation className="w-4 h-4" />
                </Button>
              </div>

              {selectedBin?.id === bin.id && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 pt-6 border-t border-gray-100"
                >
                  <div className="grid grid-cols-2 gap-6 mb-6">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Bin ID</p>
                      <p className="font-mono text-sm font-medium">{bin.id}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Last Updated</p>
                      <p className="text-sm font-medium">{bin.lastUpdated}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <Button 
                      className="h-12 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white shadow-md"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Navigation className="w-4 h-4 mr-2" />
                      Navigate
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-12 border-gray-200 hover:bg-gray-50"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <MapPin className="w-4 h-4 mr-2" />
                      Details
                    </Button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {filteredBins.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-100 p-12 text-center"
        >
          <div className="space-y-4">
            <div className="relative">
              <MapPin className="w-16 h-16 mx-auto text-gray-300" />
              <motion.div
                className="absolute -inset-4 border-2 border-gray-200 rounded-full"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <div>
              <p className="text-lg font-medium text-gray-600">No bins found</p>
              <p className="text-sm text-gray-500">Try adjusting your search or location</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}