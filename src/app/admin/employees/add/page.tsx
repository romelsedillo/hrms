import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

const AddPage = () => {
  return (
    <div className="px-6 py-6 bg-gray-100 min-h-screen">
      <Card className="max-w-3xl">
        <CardHeader>
          <CardTitle>Add New Employee</CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Employee ID */}
          <div className="space-y-2">
            <Label>Employee ID</Label>
            <Input placeholder="Enter employee ID" />
          </div>

          {/* Name */}
          <div className="space-y-2">
            <Label>Full Name</Label>
            <Input placeholder="Enter full name" />
          </div>

          {/* Department */}
          <div className="space-y-2">
            <Label>Department</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hr">HR Department</SelectItem>
                <SelectItem value="it">IT Department</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="admin">Administration</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Position */}
          <div className="space-y-2">
            <Label>Position</Label>
            <Input placeholder="Enter position" />
          </div>

          {/* Salary */}
          <div className="space-y-2">
            <Label>Salary</Label>
            <Input type="number" placeholder="Enter salary" />
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label>Status</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="onleave">On Leave</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
                <SelectItem value="terminated">Terminated</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <Button className="cursor-pointer">Add Employee</Button>
            <Button variant="outline" className="cursor-pointer">
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddPage;
