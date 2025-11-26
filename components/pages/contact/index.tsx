import { PageHero } from "@/components/shared";
import React from "react";
import { View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

export default function ContactScreen() {
  return (
    <KeyboardAwareScrollView
      className="flex-1 bg-background"
      contentContainerClassName="pb-8"
      showsVerticalScrollIndicator={false}
      enableOnAndroid
      extraScrollHeight={200}
      keyboardShouldPersistTaps="handled"
    >
      {/* Hero Section */}
      <PageHero
        icon="mail"
        title="Contact Us"
        subtitle="Get in touch with us for any inquiries about our products or services. We're here to help!"
      />

      {/* Contact Info Cards */}
      <View className="px-4 mb-6">
        <ContactInfo />
      </View>

      {/* Contact Form */}
      <View className="px-4">
        <ContactForm />
      </View>
    </KeyboardAwareScrollView>
  );
}
