import Breadcrumb from '@/components/shared/Breadcrumb';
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

  const handleDownloadCatalogue = () => {
    // TODO: Implement catalogue download
    console.log('Download catalogue for:', categoryId);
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
            className="flex-1 bg-accent rounded-lg px-4 py-2.5 flex-row items-center justify-center gap-2"
            activeOpacity={0.8}
          >
            <Ionicons name="download-outline" size={18} color="#ffffff" />
            <Text className="font-subheading text-contrast text-xs">
              Catalogue
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Product List */}
      <ProductList categoryId={categoryId} sortBy={sortParam} />
    </View>
  );
}
