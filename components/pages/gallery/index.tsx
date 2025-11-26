import { ImageModal, PageHero } from '@/components/shared';
import { buildGalleryUrl, GALLERY_IMAGES } from '@/constants';
import { Image } from 'expo-image';
import React, { useState } from 'react';
import { Dimensions, Pressable, ScrollView, View } from 'react-native';

const { width } = Dimensions.get('window');
const IMAGE_SIZE = (width - 48) / 2;

export default function GalleryScreen() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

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
        contentContainerClassName="pb-8"
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <PageHero
          icon="images"
          title="Gallery"
          subtitle="Explore our state-of-the-art facilities and manufacturing excellence"
        />

        {/* Gallery Grid */}
        <View className="px-4">
          <View className="flex-row flex-wrap gap-3">
            {GALLERY_IMAGES.map((image) => {
              const imageUrl = buildGalleryUrl(image.endpoint);
              return (
                <Pressable
                  key={image.id}
                  onPress={() => handleImagePress(imageUrl)}
                  className="bg-surface rounded-lg overflow-hidden border border-default/10"
                  style={{
                    width: IMAGE_SIZE,
                    height: IMAGE_SIZE,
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