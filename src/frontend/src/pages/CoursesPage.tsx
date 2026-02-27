import React from 'react';
import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Users, BookOpen, Award, ArrowRight, CheckCircle } from 'lucide-react';

const courseCategories = [
  {
    id: 1,
    icon: '📐',
    title: 'Grade 5–8 Foundation Maths',
    boards: ['CBSE', 'ICSE', 'Matric'],
    sessionType: 'Group & One-on-One',
    timing: 'Morning & Evening (IST)',
    color: 'teal',
    description: 'Build a strong mathematical foundation with focus on arithmetic, fractions, geometry, and algebra basics.',
    benefits: [
      'Number systems & operations',
      'Basic algebra & equations',
      'Geometry & mensuration',
      'Data handling & statistics',
    ],
    badge: 'Foundation',
  },
  {
    id: 2,
    icon: '📊',
    title: 'Grade 9–10 Secondary Maths',
    boards: ['CBSE', 'ICSE', 'Matric'],
    sessionType: 'Group & One-on-One',
    timing: 'Morning & Evening (IST)',
    color: 'amber',
    description: 'Master secondary mathematics with comprehensive coverage of all board exam topics and problem-solving techniques.',
    benefits: [
      'Real numbers & polynomials',
      'Quadratic equations',
      'Trigonometry & coordinate geometry',
      'Statistics & probability',
    ],
    badge: 'Secondary',
  },
  {
    id: 3,
    icon: '∫',
    title: 'Grade 11–12 Advanced Maths',
    boards: ['CBSE', 'ICSE'],
    sessionType: 'Group & One-on-One',
    timing: 'Morning & Evening (IST)',
    color: 'teal',
    description: 'Advanced mathematics for senior secondary students covering calculus, vectors, and complex topics.',
    benefits: [
      'Calculus (Differential & Integral)',
      'Vectors & 3D geometry',
      'Matrices & determinants',
      'Probability & statistics',
    ],
    badge: 'Advanced',
  },
  {
    id: 4,
    icon: '🏆',
    title: 'Olympiad Preparation',
    boards: ['IMO', 'NSO', 'NTSE'],
    sessionType: 'Specialized Group',
    timing: 'Flexible Scheduling',
    color: 'amber',
    description: 'Intensive preparation for national and international math olympiads with advanced problem-solving strategies.',
    benefits: [
      'Advanced problem-solving techniques',
      'Competition-level practice sets',
      'Mock olympiad tests',
      'Logical reasoning & patterns',
    ],
    badge: 'Competition',
  },
  {
    id: 5,
    icon: '📚',
    title: 'Reading Practice Classes',
    boards: ['All Boards'],
    sessionType: 'Group Classes',
    timing: 'Morning & Evening (IST)',
    color: 'teal',
    description: 'Improve reading comprehension and mathematical language skills for Grades 5–8 students.',
    benefits: [
      'Mathematical vocabulary building',
      'Word problem comprehension',
      'Reading & interpreting graphs',
      'Analytical thinking skills',
    ],
    badge: 'Grade 5–8',
  },
  {
    id: 6,
    icon: '👤',
    title: 'One-on-One Classes',
    boards: ['All Boards'],
    sessionType: 'Individual',
    timing: 'Fully Flexible',
    color: 'amber',
    description: 'Personalized one-on-one sessions tailored completely to the student\'s pace, needs, and learning style.',
    benefits: [
      'Completely personalized curriculum',
      'Flexible timing to suit your schedule',
      'Focused attention on weak areas',
      'Accelerated learning for advanced students',
    ],
    badge: 'All Grades',
  },
];

const sessionFormats = [
  {
    icon: Users,
    title: 'Group Classes',
    desc: '2–5 students per batch',
    detail: 'Small groups ensure individual attention while fostering peer learning.',
  },
  {
    icon: BookOpen,
    title: 'One-on-One',
    desc: 'Fully personalized',
    detail: 'Complete focus on a single student with customized pace and content.',
  },
  {
    icon: Clock,
    title: 'Morning Sessions',
    desc: '7:00 AM – 12:00 PM IST',
    detail: 'Early morning slots for students who prefer to study fresh.',
  },
  {
    icon: Clock,
    title: 'Evening Sessions',
    desc: '4:00 PM – 9:00 PM IST',
    detail: 'After-school slots for students with daytime commitments.',
  },
];

export default function CoursesPage() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-900 to-teal-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30 mb-4">Our Curriculum</Badge>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Courses We Offer
          </h1>
          <p className="text-teal-100 text-lg max-w-2xl mx-auto">
            Comprehensive mathematics education for Grades 5–12 across CBSE, ICSE, and Matric boards.
            Choose the format that works best for your child.
          </p>
        </div>
      </section>

      {/* Session Formats */}
      <section className="py-12 bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {sessionFormats.map((format) => (
              <div key={format.title} className="text-center p-4">
                <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center mx-auto mb-3">
                  <format.icon className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="font-semibold text-foreground text-sm">{format.title}</h3>
                <p className="text-xs text-teal-600 font-medium mt-0.5">{format.desc}</p>
                <p className="text-xs text-muted-foreground mt-1 hidden md:block">{format.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Cards */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-foreground">All Course Offerings</h2>
            <p className="text-muted-foreground mt-2">Select the course that matches your grade and goals</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courseCategories.map((course) => (
              <Card key={course.id} className="card-hover border-border shadow-card flex flex-col">
                <CardHeader className={`pb-4 ${course.color === 'teal' ? 'bg-teal-50' : 'bg-amber-50'} rounded-t-lg`}>
                  <div className="flex items-start justify-between">
                    <div className="text-4xl">{course.icon}</div>
                    <Badge
                      className={course.color === 'teal'
                        ? 'bg-teal-100 text-teal-700 border-teal-200'
                        : 'bg-amber-100 text-amber-700 border-amber-200'
                      }
                    >
                      {course.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg font-display mt-3">{course.title}</CardTitle>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {course.boards.map((board) => (
                      <Badge key={board} variant="secondary" className="text-xs">{board}</Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent className="p-5 flex-1 flex flex-col">
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{course.description}</p>

                  <div className="space-y-2 mb-4 flex-1">
                    {course.benefits.map((benefit) => (
                      <div key={benefit} className="flex items-start gap-2">
                        <CheckCircle className={`w-4 h-4 flex-shrink-0 mt-0.5 ${course.color === 'teal' ? 'text-teal-500' : 'text-amber-500'}`} />
                        <span className="text-sm text-foreground/80">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-border pt-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Users className="w-3.5 h-3.5" />
                      <span>{course.sessionType}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{course.timing}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-teal-50">
        <div className="container mx-auto px-4 text-center">
          <Award className="w-12 h-12 text-amber-500 mx-auto mb-4" />
          <h2 className="font-display text-3xl font-bold text-foreground mb-4">
            Not Sure Which Course to Choose?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Book a free demo class and let us assess your child's level and recommend the best course.
          </p>
          <Link to="/demo">
            <Button size="lg" className="bg-teal-500 hover:bg-teal-600 text-white border-0 px-8">
              Book Free Demo Class <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
