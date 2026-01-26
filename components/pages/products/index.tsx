import AnimatedButton, { ButtonState } from '@/components/shared/AnimatedButton';
import Breadcrumb from '@/components/shared/Breadcrumb';
import { downloadCatalogue } from '@/helper';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import ProductList from './ProductList';

interface ProductsScreenProps {
  categoryId?: string;
  categoryName?: string;
}

export default function ProductsScreen({ 
  categoryId = 'all', 
  categoryName = 'All Products' 
}: ProductsScreenProps) {
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [downloadState, setDownloadState] = useState<ButtonState>('idle');

  const handleDownloadCatalogue = async () => {
    await downloadCatalogue({
      categoryId,
      sortOrder,
      onStart: () => {
        setDownloadState('loading');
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
          <View className="flex-1">
            <AnimatedButton
              state={downloadState}
              onPress={handleDownloadCatalogue}
              idleText="Catalogue"
              loadingText="Downloading..."
              idleIcon="download-outline"
              style={{ height: 42, paddingHorizontal: 16, paddingVertical: 10 }}
              textSize="xs"
              iconSize={18}
              onAnimationFinish={() => setDownloadState('idle')}
            />
          </View>
        </View>
      </View>

      {/* Product List */}
      <ProductList categoryId={categoryId} sortBy={sortParam} />
    </View>
  );
}