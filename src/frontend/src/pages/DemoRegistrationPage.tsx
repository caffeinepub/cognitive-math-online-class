import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useSubmitDemoRegistration } from '../hooks/useQueries';
import type { GradeLevel } from '../backend';
import { GradeLevel as GradeLevelEnum } from '../backend';
import { CheckCircle, Loader2, GraduationCap, Clock, Users, BookOpen } from 'lucide-react';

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

const TIME_OPTIONS = [
  '7:00 AM – 8:00 AM IST',
  '8:00 AM – 9:00 AM IST',
  '9:00 AM – 10:00 AM IST',
  '10:00 AM – 11:00 AM IST',
  '4:00 PM – 5:00 PM IST',
  '5:00 PM – 6:00 PM IST',
  '6:00 PM – 7:00 PM IST',
  '7:00 PM – 8:00 PM IST',
  '8:00 PM – 9:00 PM IST',
];

export default function DemoRegistrationPage() {
  const [studentName, setStudentName] = useState('');
  const [grade, setGrade] = useState<GradeLevel | ''>('');
  const [parentMobile, setParentMobile] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const submitDemo = useSubmitDemoRegistration();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !grade || !parentMobile.trim() || !preferredTime) return;

    try {
      await submitDemo.mutateAsync({
        studentName: studentName.trim(),
        grade: grade as GradeLevel,
        parentMobile: parentMobile.trim(),
        preferredTime,
      });
      setSubmitted(true);
    } catch (err) {
      console.error('Demo registration error:', err);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-background animate-fade-in">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-20 h-20 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-teal-600" />
          </div>
          <h2 className="font-display text-3xl font-bold text-foreground mb-3">
            Registration Successful! 🎉
          </h2>
          <p className="text-muted-foreground text-lg mb-2">
            Thank you for registering for a free demo class!
          </p>
          <p className="text-muted-foreground mb-8">
            Our teacher will review your request and contact you at <strong>{parentMobile}</strong> to confirm
            the demo class schedule. We look forward to meeting <strong>{studentName}</strong>!
          </p>
          <div className="bg-teal-50 rounded-xl p-4 text-left space-y-2 mb-8">
            <h4 className="font-semibold text-teal-800 text-sm">What happens next?</h4>
            <div className="space-y-1.5 text-sm text-teal-700">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-teal-200 flex items-center justify-center text-xs font-bold">1</span>
                Teacher reviews your registration
              </div>
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-teal-200 flex items-center justify-center text-xs font-bold">2</span>
                You receive a WhatsApp/call confirmation
              </div>
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-teal-200 flex items-center justify-center text-xs font-bold">3</span>
                Attend your free 1-day demo class
              </div>
            </div>
          </div>
          <Button
            onClick={() => { setSubmitted(false); setStudentName(''); setGrade(''); setParentMobile(''); setPreferredTime(''); }}
            variant="outline"
            className="border-teal-500 text-teal-700 hover:bg-teal-50"
          >
            Register Another Student
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-900 to-teal-700 text-white py-14">
        <div className="container mx-auto px-4 text-center">
          <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30 mb-4">Free Trial</Badge>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Book Your Free Demo Class
          </h1>
          <p className="text-teal-100 text-lg max-w-xl mx-auto">
            Experience our unique cognitive learning approach with a free 1-day demo class. No commitment required!
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
            {/* Form */}
            <Card className="shadow-card-hover border-border">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-teal-gradient flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="font-display text-xl">Demo Class Registration</CardTitle>
                    <CardDescription>Fill in the details below</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="studentName">Student Name *</Label>
                    <Input
                      id="studentName"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Enter student's full name"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="grade">Grade *</Label>
                    <Select value={grade} onValueChange={(v) => setGrade(v as GradeLevel)} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select grade" />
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
                      type="tel"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="preferredTime">Preferred Time Slot *</Label>
                    <Select value={preferredTime} onValueChange={setPreferredTime} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select preferred time" />
                      </SelectTrigger>
                      <SelectContent>
                        {TIME_OPTIONS.map((time) => (
                          <SelectItem key={time} value={time}>{time}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {submitDemo.isError && (
                    <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-lg">
                      Something went wrong. Please try again.
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={submitDemo.isPending || !studentName.trim() || !grade || !parentMobile.trim() || !preferredTime}
                    className="w-full bg-teal-500 hover:bg-teal-600 text-white border-0 py-5"
                    size="lg"
                  >
                    {submitDemo.isPending ? (
                      <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Submitting...</>
                    ) : (
                      'Book Free Demo Class'
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By submitting, you agree to be contacted by our teacher to confirm the demo class.
                  </p>
                </form>
              </CardContent>
            </Card>

            {/* Info */}
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-3">
                  What to Expect in Your Demo Class
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our free demo class gives you a complete experience of our teaching methodology.
                  The teacher will assess your child's current level and demonstrate our cognitive learning approach.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    icon: Clock,
                    title: '45-Minute Session',
                    desc: 'A full-length class covering a topic from your child\'s current grade.',
                    color: 'teal',
                  },
                  {
                    icon: Users,
                    title: 'Level Assessment',
                    desc: 'Teacher evaluates the student\'s strengths and areas for improvement.',
                    color: 'amber',
                  },
                  {
                    icon: BookOpen,
                    title: 'Concept Demonstration',
                    desc: 'Experience our unique cognitive teaching method firsthand.',
                    color: 'teal',
                  },
                  {
                    icon: GraduationCap,
                    title: 'Course Recommendation',
                    desc: 'Get a personalized course recommendation based on the assessment.',
                    color: 'amber',
                  },
                ].map(({ icon: Icon, title, desc, color }) => (
                  <div key={title} className="flex gap-4">
                    <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center ${color === 'teal' ? 'bg-teal-50' : 'bg-amber-50'}`}>
                      <Icon className={`w-5 h-5 ${color === 'teal' ? 'text-teal-600' : 'text-amber-600'}`} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">{title}</h4>
                      <p className="text-muted-foreground text-sm mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
                <h4 className="font-semibold text-amber-800 mb-2">💡 Completely Free!</h4>
                <p className="text-amber-700 text-sm">
                  The demo class is 100% free with no obligation to enroll. We want you to be completely
                  confident before making any commitment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
