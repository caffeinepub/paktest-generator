import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useSaveCallerUserProfile } from '../../hooks/useCurrentUserProfile';
import { UserRole, Language, PlanType } from '../../backend';
import { BookOpen, GraduationCap, Shield } from 'lucide-react';

interface RoleSelectDialogProps {
  open: boolean;
}

export default function RoleSelectDialog({ open }: RoleSelectDialogProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.student);
  const { mutate: saveProfile, isPending } = useSaveCallerUserProfile();

  const handleSubmit = () => {
    saveProfile({
      role: selectedRole,
      email: undefined,
      phone: undefined,
      preferredLanguage: Language.english,
      planType: PlanType.free,
      boards: undefined,
      classLevels: undefined,
      subjects: undefined
    });
  };

  return (
    <Dialog open={open}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl">Welcome to PakTest Generator</DialogTitle>
          <DialogDescription>Please select your role to continue</DialogDescription>
        </DialogHeader>

        <RadioGroup value={selectedRole} onValueChange={(value) => setSelectedRole(value as UserRole)} className="gap-4">
          <div className="flex items-start space-x-3 space-y-0 rounded-lg border-2 border-muted p-4 hover:border-primary transition-colors cursor-pointer">
            <RadioGroupItem value={UserRole.student} id="student" />
            <Label htmlFor="student" className="flex-1 cursor-pointer">
              <div className="flex items-center gap-3 mb-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                <span className="font-semibold">Student</span>
              </div>
              <p className="text-sm text-muted-foreground">Practice test papers and improve your exam preparation</p>
            </Label>
          </div>

          <div className="flex items-start space-x-3 space-y-0 rounded-lg border-2 border-muted p-4 hover:border-primary transition-colors cursor-pointer">
            <RadioGroupItem value={UserRole.teacher} id="teacher" />
            <Label htmlFor="teacher" className="flex-1 cursor-pointer">
              <div className="flex items-center gap-3 mb-2">
                <BookOpen className="h-5 w-5 text-primary" />
                <span className="font-semibold">Teacher</span>
              </div>
              <p className="text-sm text-muted-foreground">Generate and save custom test papers for your students</p>
            </Label>
          </div>

          <div className="flex items-start space-x-3 space-y-0 rounded-lg border-2 border-muted p-4 hover:border-primary transition-colors cursor-pointer">
            <RadioGroupItem value={UserRole.admin} id="admin" />
            <Label htmlFor="admin" className="flex-1 cursor-pointer">
              <div className="flex items-center gap-3 mb-2">
                <Shield className="h-5 w-5 text-primary" />
                <span className="font-semibold">Admin</span>
              </div>
              <p className="text-sm text-muted-foreground">Manage syllabus, questions, and monitor usage</p>
            </Label>
          </div>
        </RadioGroup>

        <Button onClick={handleSubmit} disabled={isPending} size="lg" className="w-full">
          {isPending ? 'Setting up...' : 'Continue'}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
