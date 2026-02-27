import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useSaveCallerUserProfile, useRegisterStudent } from '../hooks/useQueries';
import type { GradeLevel } from '../backend';
import { GradeLevel as GradeLevelEnum } from '../backend';
import { Loader2, GraduationCap } from 'lucide-react';

interface ProfileSetupModalProps {
  open: boolean;
}

const GRADE_OPTIONS: { value: GradeLevel; label: string }[] = [
  { value: GradeLevelEnum.grade5, label: 'Grade 5' },
  { value: GradeLevelEnum.grade6, label: 'Grade 6' },
  { value: GradeLevelEnum.grade7, label: 'Grade 7' },
  { value: GradeLevelEnum.grade8, label: 'Grade 8' },
  { value: GradeLevelEnum.grade9, label: 'Grade 9' },
  { value: GradeLevelEnum.grade10, label: 'Grade 10' },
  { value: GradeLevelEnum.grade11, label: 'Grade 11' },
  { value: GradeLevelEnum.grade12, label: 'Grade 12' },
];

export default function ProfileSetupModal({ open }: ProfileSetupModalProps) {
  const [step, setStep] = useState<'role' | 'details'>('role');
  const [role, setRole] = useState<'student' | 'parent' | ''>('');
  const [name, setName] = useState('');
  const [grade, setGrade] = useState<GradeLevel | ''>('');
  const [parentMobile, setParentMobile] = useState('');
  const [linkedStudentId, setLinkedStudentId] = useState('');

  const saveProfile = useSaveCallerUserProfile();
  const registerStudent = useRegisterStudent();

  const handleRoleSelect = (selectedRole: 'student' | 'parent') => {
    setRole(selectedRole);
    setStep('details');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      if (role === 'student') {
        if (!grade || !parentMobile.trim()) return;
        // Register student profile
        await registerStudent.mutateAsync({ name: name.trim(), grade: grade as GradeLevel, parentMobile: parentMobile.trim() });
        // Save user profile
        await saveProfile.mutateAsync({
          name: name.trim(),
          role: 'student',
          grade: grade as GradeLevel,
          parentMobile: parentMobile.trim(),
          linkedStudentId: undefined,
        });
      } else if (role === 'parent') {
        const { Principal } = await import('@dfinity/principal');
        let linkedPrincipal: import('@dfinity/principal').Principal | undefined;
        if (linkedStudentId.trim()) {
          try {
            linkedPrincipal = Principal.fromText(linkedStudentId.trim());
          } catch {
            // invalid principal, skip
          }
        }
        await saveProfile.mutateAsync({
          name: name.trim(),
          role: 'parent',
          grade: undefined,
          parentMobile: undefined,
          linkedStudentId: linkedPrincipal,
        });
      }
    } catch (err) {
      console.error('Profile setup error:', err);
    }
  };

  const isLoading = saveProfile.isPending || registerStudent.isPending;

  return (
    <Dialog open={open}>
      <DialogContent className="sm:max-w-md" onInteractOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <DialogTitle className="text-xl font-display">Welcome!</DialogTitle>
          </div>
          <DialogDescription>
            {step === 'role'
              ? 'Please select your role to get started with Cognitive Math Online Class.'
              : `Set up your ${role} profile to continue.`}
          </DialogDescription>
        </DialogHeader>

        {step === 'role' && (
          <div className="grid grid-cols-2 gap-4 mt-4">
            <button
              onClick={() => handleRoleSelect('student')}
              className="flex flex-col items-center gap-3 p-6 rounded-xl border-2 border-border hover:border-teal-500 hover:bg-teal-50 transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center group-hover:bg-teal-200 transition-colors">
                <GraduationCap className="w-6 h-6 text-teal-600" />
              </div>
              <div className="text-center">
                <div className="font-semibold text-foreground">Student</div>
                <div className="text-xs text-muted-foreground mt-1">Access classes & materials</div>
              </div>
            </button>
            <button
              onClick={() => handleRoleSelect('parent')}
              className="flex flex-col items-center gap-3 p-6 rounded-xl border-2 border-border hover:border-amber-500 hover:bg-amber-50 transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center group-hover:bg-amber-200 transition-colors">
                <span className="text-2xl">👨‍👩‍👧</span>
              </div>
              <div className="text-center">
                <div className="font-semibold text-foreground">Parent</div>
                <div className="text-xs text-muted-foreground mt-1">Track child's progress</div>
              </div>
            </button>
          </div>
        )}

        {step === 'details' && (
          <form onSubmit={handleSubmit} className="space-y-4 mt-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </div>

            {role === 'student' && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="grade">Grade *</Label>
                  <Select value={grade} onValueChange={(v) => setGrade(v as GradeLevel)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your grade" />
                    </SelectTrigger>
                    <SelectContent>
                      {GRADE_OPTIONS.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="parentMobile">Parent Mobile Number *</Label>
                  <Input
                    id="parentMobile"
                    value={parentMobile}
                    onChange={(e) => setParentMobile(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>
              </>
            )}

            {role === 'parent' && (
              <div className="space-y-2">
                <Label htmlFor="linkedStudentId">Student's Principal ID (optional)</Label>
                <Input
                  id="linkedStudentId"
                  value={linkedStudentId}
                  onChange={(e) => setLinkedStudentId(e.target.value)}
                  placeholder="Enter your child's principal ID"
                />
                <p className="text-xs text-muted-foreground">
                  Ask your child to share their principal ID from their dashboard.
                </p>
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep('role')}
                className="flex-1"
              >
                Back
              </Button>
              <Button
                type="submit"
                disabled={isLoading || !name.trim() || (role === 'student' && (!grade || !parentMobile.trim()))}
                className="flex-1 bg-teal-500 hover:bg-teal-600 text-white"
              >
                {isLoading ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Setting up...</>
                ) : (
                  'Complete Setup'
                )}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
