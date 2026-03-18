import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function AddDepartmentDialog() {
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className="cursor-pointer">Add Department</Button>
        </DialogTrigger>
        <DialogContent className="w-full bg-slate-50 border-slate-500 dark:bg-slate-800">
          <DialogHeader>
            <DialogTitle>Add New Department</DialogTitle>
            <DialogDescription>
              Fill in the details for the new department.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">Department Name</Label>
              <Input id="name-1" name="name" defaultValue="" />
            </Field>
            <Field>
              <Label htmlFor="name-1">Department</Label>
              <Input id="name-1" name="name" defaultValue="" />
            </Field>
            <Field>
              <Label htmlFor="name-1">Name</Label>
              <Input id="name-1" name="name" defaultValue="" />
            </Field>
            <Field>
              <Label htmlFor="name-1">Monthly Salary</Label>
              <Input id="name-1" name="name" defaultValue="" />
            </Field>
            <Field>
              <Label htmlFor="username-1">Email</Label>
              <Input
                id="username-1"
                name="username"
                defaultValue="@gmail.com"
              />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
