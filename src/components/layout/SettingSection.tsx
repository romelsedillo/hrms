import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const SettingSection = () => {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Profile Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Admin Profile</CardTitle>
          <CardDescription>Update your personal information.</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Full Name</Label>
            <Input placeholder="Juan Dela Cruz" />
          </div>

          <div className="space-y-2">
            <Label>Email</Label>
            <Input type="email" placeholder="admin@lgu.gov" />
          </div>

          <Button>Update Profile</Button>
        </CardContent>
      </Card>

      {/* System Settings */}
      <Card>
        <CardHeader>
          <CardTitle>System Settings</CardTitle>
          <CardDescription>Configure HRMS system information.</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>System Name</Label>
            <Input placeholder="LGU HRMS" />
          </div>

          <div className="space-y-2">
            <Label>Organization</Label>
            <Input placeholder="Municipality of Example" />
          </div>

          <Button>Save Settings</Button>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>
            Manage system notification preferences.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Email Notifications</Label>
            <Switch />
          </div>

          <div className="flex items-center justify-between">
            <Label>Leave Request Alerts</Label>
            <Switch />
          </div>

          <div className="flex items-center justify-between">
            <Label>Attendance Alerts</Label>
            <Switch />
          </div>

          <Button>Update Notifications</Button>
        </CardContent>
      </Card>

      {/* Security Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Security</CardTitle>
          <CardDescription>Update your account password.</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>New Password</Label>
            <Input type="password" />
          </div>

          <div className="space-y-2">
            <Label>Confirm Password</Label>
            <Input type="password" />
          </div>

          <Button variant="destructive">Change Password</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingSection;
