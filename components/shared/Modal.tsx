import { Ionicons } from '@expo/vector-icons';
import React, { ReactNode } from 'react';
import { Modal, Pressable, Text, TouchableOpacity, View } from 'react-native';

interface BaseModalProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export default function BaseModal({ visible, onClose, title, children }: BaseModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      {/* Backdrop */}
      <Pressable
        style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
        onPress={onClose}
      >
        <View className="flex-1 items-center justify-center px-4">
          {/* Modal Content */}
          <Pressable onPress={(e) => e.stopPropagation()}>
            <View className="bg-surface rounded-xl w-full max-w-md shadow-lg">
              {/* Header */}
              <View className="flex-row items-center justify-between px-5 py-4 border-b border-default/10">
                <Text className="font-heading text-heading text-lg">{title}</Text>
                <TouchableOpacity
                  onPress={onClose}
                  className="w-8 h-8 items-center justify-center"
                  activeOpacity={0.7}
                >
                  <Ionicons name="close" size={24} color="#666666" />
                </TouchableOpacity>
              </View>

              {/* Body */}
              <View className="px-5 py-4">{children}</View>
            </View>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
}