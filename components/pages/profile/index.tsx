import React, { useState } from 'react';
import { View } from 'react-native';
import CustomCoils from './CustomCoils';
import Enquiry from './Enquiry';
import Orders from './Orders';
import ProfileTabs, { ProfileTab } from './ProfileTabs';
import Settings from './Settings';

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState<ProfileTab>('profile');

  const renderContent = () => {
    switch (activeTab) {
      case 'orders':
        return <Orders />;
      case 'enquiry':
        return <Enquiry />;
      case 'custom-coils':
        return <CustomCoils />;
      case 'profile':
        return <Settings />;
      default:
        return <Settings />;
    }
  };

  return (
    <View className="flex-1 bg-background">
      {/* Fixed Header */}
      {/* <ProfileHeader /> */}

      {/* Fixed Tabs */}
      <ProfileTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Scrollable Content */}
      {renderContent()}
    </View>
  );
}