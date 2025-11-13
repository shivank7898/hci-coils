import LottieView from 'lottie-react-native';
import React from 'react';
import { Text, View } from 'react-native';

interface LottieAnimationProps {
  source: any;
  size?: number;
  loop?: boolean;
  title?: string;
  message?: string;
}

export default function LottieAnimation({
  source,
  size = 200,
  loop = false,
  title,
  message,
}: LottieAnimationProps) {
  return (
    <View className="items-center justify-center">
      <LottieView
        source={source}
        style={{ width: size, height: size }}
        autoPlay
        loop={loop}
      />
      
      {title && (
        <Text className="font-heading text-heading text-2xl text-center mt-4">
          {title}
        </Text>
      )}
      
      {message && (
        <Text className="font-body text-default text-base text-center mt-2 px-4">
          {message}
        </Text>
      )}
    </View>
  );
}