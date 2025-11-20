import { SuccessAnimation } from '@/assets';
import Breadcrumb from '@/components/shared/Breadcrumb';
import { downloadCatalogue } from '@/helper';
import { Ionicons } from '@expo/vector-icons';
import LottieView from 'lottie-react-native';
import React, { useState } from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import ProductList from './ProductList';

interface ProductsScreenProps {
  categoryId?: string;
  categoryName?: string;
}

type DownloadState = 'idle' | 'downloading' | 'success';

export default function ProductsScreen({ 
  categoryId = 'all', 
  categoryName = 'All Products' 
}: ProductsScreenProps) {
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [downloadState, setDownloadState] = useState<DownloadState>('idle');

  const handleDownloadCatalogue = async () => {
    await downloadCatalogue({
      categoryId,
      sortOrder,
      onStart: () => {
        setDownloadState('downloading');
      },
      onSuccess: () => {
        setDownloadState('success');
      },
      onError: () => {
        setDownloadState('idle');
      },
    });
  };

  const toggleSortOrder = () => {
    setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
  };

  const sortParam = `plength_${sortOrder}`;

  return (
    <View className="flex-1 bg-background">
      {/* Breadcrumb */}
      <Breadcrumb pageName={categoryName} />

      {/* Header with Sort and Download Buttons */}
      <View className="px-4 py-3 border-b border-default/10">
        <View className="flex-row items-center justify-between gap-2">
          {/* Sort Toggle Button */}
          <TouchableOpacity
            onPress={toggleSortOrder}
            className="flex-1 bg-surface border border-default/10 rounded-lg px-4 py-2.5 flex-row items-center justify-center gap-2"
            activeOpacity={0.8}
            disabled={downloadState !== 'idle'}
          >
            <Ionicons 
              name={sortOrder === 'asc' ? 'arrow-up-outline' : 'arrow-down-outline'} 
              size={18} 
              color="#3fbbc0" 
            />
            <Text className="font-subheading text-default text-xs">
              {sortOrder === 'asc' ? 'Ascending' : 'Descending'}
            </Text>
          </TouchableOpacity>

          {/* Download Catalogue Button */}
          <TouchableOpacity
            onPress={handleDownloadCatalogue}
            className={`flex-1 rounded-lg px-4 py-2.5  overflow-hidden ${
              downloadState === 'success' ? 'bg-white border-2 border-accent' : 'bg-accent'
            }`}
            activeOpacity={0.8}
            disabled={downloadState !== 'idle'}
            style={{ height: 42 }}
          >
            <View className="flex-1 items-center justify-center relative">
              {downloadState === 'downloading' && (
                <View className="flex-row items-center gap-2">
                  <ActivityIndicator size="small" color="#ffffff" />
                  <Text className="font-subheading text-contrast text-xs">
                    Downloading...
                  </Text>
                </View>
              )}

              {downloadState === 'success' && (
                <>
                  {/* Hidden content to maintain button size */}
                  <View className="flex-row items-center gap-2 opacity-0">
                    <Ionicons name="download-outline" size={18} color="#ffffff" />
                    <Text className="font-subheading text-default text-xs">
                      Catalogue
                    </Text>
                  </View>
                  
                  {/* Animation overlay - cropped to fit */}
                  <View className="absolute inset-0 items-center justify-center">
                    <LottieView
                      source={SuccessAnimation}
                      style={{ width: 60, height: 60 }}
                      autoPlay
                      loop={false}
                      onAnimationFinish={() => setDownloadState('idle')}
                    />
                  </View>
                </>
              )}

              {downloadState === 'idle' && (
                <View className="flex-row items-center gap-2">
                  <Ionicons name="download-outline" size={18} color="#ffffff" />
                  <Text className="font-subheading text-contrast text-xs">
                    Catalogue
                  </Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Product List */}
      <ProductList categoryId={categoryId} sortBy={sortParam} />
    </View>
  );
}
