import { ErrorAnimation, SuccessAnimation } from '@/assets';
import { Ionicons } from '@expo/vector-icons';
import LottieView from 'lottie-react-native';
import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View, ViewStyle } from 'react-native';

export type ButtonState = 'idle' | 'loading' | 'success' | 'error';

interface AnimatedButtonProps {
  state: ButtonState;
  onPress: () => void;
  idleText: string;
  loadingText: string;
  idleIcon?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  style?: ViewStyle;
  textSize?: 'xs' | 'sm' | 'base';
  iconSize?: number;
  onAnimationFinish?: () => void;
  backgroundColor?: string;
  textColor?: string;
}

export default function AnimatedButton({
  state,
  onPress,
  idleText,
  loadingText,
  idleIcon,
  disabled = false,
  style,
  textSize = 'xs',
  iconSize = 18,
  backgroundColor = '#3fbbc0',
  textColor = '#ffffff',
  onAnimationFinish,
}: AnimatedButtonProps) {
  const textSizeClass = textSize === 'xs' ? 'text-xs' : textSize === 'sm' ? 'text-sm' : 'text-base';
  
  return (
    <TouchableOpacity
      onPress={onPress}
      className="rounded-lg overflow-hidden"
      style={[
        {
          backgroundColor: state === 'success' || state === 'error' ? '#ffffff' : backgroundColor,
          borderWidth: state === 'success' || state === 'error' ? 2 : 0,
          borderColor: state === 'success' || state === 'error' ? backgroundColor : 'transparent',
        },
        style,
      ]}
      activeOpacity={0.8}
      disabled={disabled || state !== 'idle'}
    >
      <View className="flex-1 items-center justify-center">
        {state === 'loading' ? (
          <View className="flex-row items-center gap-2">
            <ActivityIndicator size="small" color={textColor} />
            <Text className={`font-subheading ${textSizeClass}`} style={{ color: textColor }}>
              {loadingText}
            </Text>
          </View>
        ) : state === 'success' ? (
          <View className="items-center justify-center">
            <LottieView
              source={SuccessAnimation}
              style={{ width: 60, height: 60 }}
              autoPlay
              loop={false}
              onAnimationFinish={onAnimationFinish}
            />
          </View>
        ) : state === 'error' ? (
          <View className="items-center justify-center">
            <LottieView
              source={ErrorAnimation}
              style={{ width: 30, height: 30 }}
              autoPlay
              loop={false}
              onAnimationFinish={onAnimationFinish}
            />
          </View>
        ) : (
          <View className="flex-row items-center gap-2">
            {idleIcon && <Ionicons name={idleIcon} size={iconSize} color={textColor} />}
            <Text className={`font-subheading ${textSizeClass}`} style={{ color: textColor }}>
              {idleText}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}
