import React from "react";
import SettingSection from "@/components/layout/SettingSection";

const SettingsPage = () => {
  return (
    <div className="px-6 py-6 bg-muted/40 min-h-screen space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>

      <SettingSection />
    </div>
  );
};

export default SettingsPage;
