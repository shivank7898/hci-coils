import { ImageModal, PageHero } from '@/components/shared';
import { buildGalleryUrl, GALLERY_IMAGES } from '@/constants';
import { useResponsiveGrid } from '@/hooks';
import { Image } from 'expo-image';
import React, { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

export default function GalleryScreen() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { itemWidth, gap } = useResponsiveGrid(32);

  const handleImagePress = (imageUrl: string) => {
    setSelectedImage(imageUrl);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
  };

  return (
    <>
      <ScrollView
        className="flex-1 bg-background"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section - full width */}
        <PageHero
          icon="images"
          title="Gallery"
          subtitle="Explore our state-of-the-art facilities and manufacturing excellence"
        />

        {/* Gallery Grid - responsive columns, full width */}
        <View className="px-4">
          <View className="flex-row flex-wrap" style={{ gap }}>
            {GALLERY_IMAGES.map((image) => {
              const imageUrl = buildGalleryUrl(image.endpoint);
              return (
                <Pressable
                  key={image.id}
                  onPress={() => handleImagePress(imageUrl)}
                  className="bg-surface rounded-lg overflow-hidden border border-default/10"
                  style={{
                    width: itemWidth,
                    aspectRatio: 1,
                  }}
                >
                  <Image
                    source={{ uri: imageUrl }}
                    style={{ width: '100%', height: '100%' }}
                    contentFit="cover"
                    transition={200}
                    // placeholder={require('@/assets/images/placeholder.png')}
                  />
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Full Screen Image Modal */}
      <ImageModal
        visible={selectedImage !== null}
        imageUrl={selectedImage || ''}
        onClose={handleCloseModal}
      />
    </>
  );
}