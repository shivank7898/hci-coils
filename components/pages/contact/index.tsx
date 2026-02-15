import { PageHero, ResponsiveContainer } from "@/components/shared";
import React from "react";
import { View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

export default function ContactScreen() {
  return (
    <KeyboardAwareScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{ paddingBottom: 32 }}
      showsVerticalScrollIndicator={false}
      enableOnAndroid
      extraScrollHeight={200}
      keyboardShouldPersistTaps="handled"
    >
      {/* Hero + Contact Info - full width */}
      <PageHero
        icon="mail"
        title="Contact Us"
        subtitle="Get in touch with us for any inquiries about our products or services. We're here to help!"
      />

      <View className="px-4 mb-6">
        <ContactInfo />
      </View>

      {/* Form - centered with max-width */}
      <View className="px-4" style={{ alignItems: 'center' }}>
        <ResponsiveContainer maxWidth={480}>
          <ContactForm />
        </ResponsiveContainer>
      </View>
    </KeyboardAwareScrollView>
  );
}
