import { useEvent } from 'expo';
import { LinearGradient } from 'expo-linear-gradient';
import { useVideoPlayer, VideoView } from 'expo-video';
import React, { useEffect, useRef } from 'react';
import { ActivityIndicator, Animated, Easing, Text, View } from 'react-native';

type Props = {
    uri: string;
    height?: number;
    title?: string;
    subtitle?: string;
};

export default function VideoHeader({ uri, height = 224, title, subtitle }: Props) {
    const player = useVideoPlayer(uri, (p) => {
        p.loop = true;
        p.muted = true;
        p.play();
    });

    const { status } = useEvent(player, 'statusChange', { status: player.status });
    const isLoading = status !== 'readyToPlay';

    const shimmer = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        const loop = Animated.loop(
            Animated.sequence([
                Animated.timing(shimmer, { toValue: 1, duration: 900, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
                Animated.timing(shimmer, { toValue: 0, duration: 900, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
            ])
        );
        loop.start();
        return () => loop.stop();
    }, [shimmer]);
    const shimmerOpacity = shimmer.interpolate({ inputRange: [0, 1], outputRange: [0.35, 0.9] });

    return (
        <View className="px-4 pt-2">
            <View style={{ height }} className="rounded-2xl overflow-hidden bg-black">
                {isLoading && (
                    <View className="absolute inset-0">
                        <View className="absolute inset-0 bg-neutral-300 dark:bg-neutral-700" />
                        <Animated.View style={{ opacity: shimmerOpacity }} className="absolute inset-0 bg-neutral-200 dark:bg-neutral-600" />
                        <View className="absolute inset-0 items-center justify-center">
                            <ActivityIndicator size="small" color="#ffffff" />
                        </View>
                    </View>
                )}

                <VideoView
                    style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}
                    player={player}
                    contentFit="cover"
                    allowsPictureInPicture={false}
                    surfaceType="textureView"
                    nativeControls={false}
                />

                <LinearGradient
                    colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.35)', 'rgba(0,0,0,0.9)']}
                    locations={[0, 0.6, 1]}
                    style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 80 }}
                />

                {(title || subtitle) && (
                    <View className="absolute bottom-0 left-0 right-0 p-4" pointerEvents="none">
                        {!!title && <Text className="font-heading text-contrast text-base opacity-90">{title}</Text>}
                        {!!subtitle && <Text className="font-body text-contrast/80 text-xs">{subtitle}</Text>}
                    </View>
                )}
            </View>
        </View>
    );
}