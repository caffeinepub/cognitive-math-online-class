import React from 'react';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  BookOpen, Brain, Users, Star, CheckCircle, Clock, Award,
  ArrowRight, GraduationCap, Target, Lightbulb, Heart
} from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'Cognitive Learning',
    description: 'We focus on deep understanding, not just memorization. Students learn to think mathematically.',
    color: 'text-teal-600',
    bg: 'bg-teal-50',
  },
  {
    icon: Target,
    title: 'Concept Clarity',
    description: 'Every concept is explained from the ground up with real-world examples and visual aids.',
    color: 'text-amber-600',
    bg: 'bg-amber-50',
  },
  {
    icon: Users,
    title: 'Individual Attention',
    description: 'Small group sizes (2–5 students) ensure every student gets personalized guidance.',
    color: 'text-teal-600',
    bg: 'bg-teal-50',
  },
  {
    icon: Heart,
    title: 'Support for Slow Learners',
    description: 'Patient, encouraging teaching style that helps every student progress at their own pace.',
    color: 'text-amber-600',
    bg: 'bg-amber-50',
  },
  {
    icon: Lightbulb,
    title: 'Worksheets & Tests',
    description: 'Regular practice worksheets and weekly tests to reinforce learning and track progress.',
    color: 'text-teal-600',
    bg: 'bg-teal-50',
  },
  {
    icon: Clock,
    title: 'Flexible Scheduling',
    description: 'Morning and evening sessions available in IST to fit every family\'s schedule.',
    color: 'text-amber-600',
    bg: 'bg-amber-50',
  },
];

const courses = [
  { grade: 'Grade 5–8', subject: 'Foundation Maths', boards: 'CBSE / ICSE / Matric', icon: '📐' },
  { grade: 'Grade 9–10', subject: 'Secondary Maths', boards: 'CBSE / ICSE / Matric', icon: '📊' },
  { grade: 'Grade 11–12', subject: 'Advanced Maths', boards: 'CBSE / ICSE', icon: '∫' },
  { grade: 'Grade 5–8', subject: 'Olympiad Prep', boards: 'IMO / NSO', icon: '🏆' },
  { grade: 'Grade 5–8', subject: 'Reading Practice', boards: 'All Boards', icon: '📚' },
  { grade: 'All Grades', subject: 'One-on-One Classes', boards: 'Flexible Timing', icon: '👤' },
];

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Parent of Grade 8 Student',
    text: 'My daughter\'s math scores improved dramatically. The teacher explains concepts so clearly!',
    rating: 5,
  },
  {
    name: 'Rahul Verma',
    role: 'Grade 10 Student',
    text: 'I used to fear math. Now I actually enjoy solving problems. The cognitive approach really works.',
    rating: 5,
  },
  {
    name: 'Anita Patel',
    role: 'Parent of Grade 6 Student',
    text: 'Excellent teaching methodology. My son went from failing to scoring 90+ in just 3 months.',
    rating: 5,
  },
];

export default function HomePage() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-900 via-teal-800 to-teal-700 text-white">
        <div className="absolute inset-0 opacity-10">
          <img
            src="/assets/generated/hero-banner.dim_1400x500.png"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        {/* Math symbols decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {['∑', '∫', 'π', '√', '∞', '÷', '×', '≈'].map((sym, i) => (
            <span
              key={i}
              className="absolute text-white/5 font-display font-bold select-none"
              style={{
                fontSize: `${3 + (i % 4)}rem`,
                top: `${10 + (i * 11) % 80}%`,
                left: `${5 + (i * 13) % 90}%`,
              }}
            >
              {sym}
            </span>
          ))}
        </div>

        <div className="container mx-auto px-4 py-20 md:py-28 relative z-10">
          <div className="max-w-3xl">
            <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30 mb-6 text-sm px-4 py-1.5">
              🎓 Online Math Classes for Grades 5–12
            </Badge>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              COGNITIVE MATH
              <span className="block text-amber-400">ONLINE CLASS</span>
            </h1>
            <p className="text-xl md:text-2xl text-teal-100 font-light mb-4 italic">
              "Strengthening Math Through Cognitive Learning"
            </p>
            <p className="text-teal-200 text-lg mb-10 max-w-2xl leading-relaxed">
              Expert math tutoring with a focus on deep understanding, concept clarity, and individual attention.
              CBSE, ICSE & Matric boards. Morning & Evening sessions available.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/demo">
                <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white border-0 text-base px-8 py-6 rounded-xl shadow-lg">
                  Book Free 1-Day Demo
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/courses">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 text-base px-8 py-6 rounded-xl">
                  View Courses
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60L1440 60L1440 20C1200 60 960 0 720 20C480 40 240 0 0 20L0 60Z" fill="oklch(0.98 0.005 200)" />
          </svg>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-background py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '500+', label: 'Students Taught' },
              { value: '8', label: 'Grade Levels' },
              { value: '3', label: 'Boards Covered' },
              { value: '95%', label: 'Score Improvement' },
            ].map((stat) => (
              <div key={stat.label} className="space-y-1">
                <div className="text-3xl font-display font-bold text-teal-600">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Introduction */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-teal-100 text-teal-700 border-teal-200 mb-4">About Us</Badge>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                A Different Approach to
                <span className="text-gradient-teal block">Math Education</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Cognitive Math Online Class is dedicated to delivering high-quality mathematics education
                that goes beyond rote learning. We believe every student can excel in math when taught
                with the right approach.
              </p>
              <ul className="space-y-3">
                {[
                  'Focus on conceptual understanding over memorization',
                  'Personalized attention for each student',
                  'Special support for slow learners',
                  'Regular assessments and detailed feedback',
                  'Parent communication and progress updates',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: '🧠', title: 'Cognitive Approach', desc: 'Train the mind to think mathematically' },
                { icon: '📝', title: 'Regular Tests', desc: 'Weekly assessments to track progress' },
                { icon: '👥', title: 'Small Groups', desc: '2–5 students per batch for focus' },
                { icon: '🎯', title: 'Goal-Oriented', desc: 'Targeted preparation for exams' },
              ].map((item) => (
                <Card key={item.title} className="card-hover border-border shadow-card">
                  <CardContent className="p-5">
                    <div className="text-3xl mb-3">{item.icon}</div>
                    <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Teacher Profile */}
      <section className="py-16 bg-teal-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="bg-teal-100 text-teal-700 border-teal-200 mb-4">Meet Your Teacher</Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Expert Guidance from a Dedicated Educator
            </h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <Card className="shadow-card-hover border-0 overflow-hidden">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row">
                  <div className="bg-teal-gradient p-8 md:w-64 flex flex-col items-center justify-center text-white text-center">
                    <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center mb-4">
                      <GraduationCap className="w-12 h-12 text-white" />
                    </div>
                    <h3 className="font-display font-bold text-xl">Math Teacher</h3>
                    <p className="text-teal-100 text-sm mt-1">Founder & Lead Educator</p>
                    <div className="flex gap-1 mt-3">
                      {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                    </div>
                  </div>
                  <div className="p-8 flex-1">
                    <h4 className="font-semibold text-foreground text-lg mb-4">Qualifications & Expertise</h4>
                    <div className="space-y-3">
                      {[
                        { icon: Award, text: 'B.Sc. / B.Ed. in Mathematics' },
                        { icon: BookOpen, text: 'Expert in CBSE, ICSE & State Board curriculum' },
                        { icon: Users, text: '10+ years of teaching experience' },
                        { icon: Target, text: 'Specialization in Olympiad preparation' },
                        { icon: Brain, text: 'Cognitive learning methodology expert' },
                      ].map(({ icon: Icon, text }) => (
                        <div key={text} className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center flex-shrink-0">
                            <Icon className="w-4 h-4 text-teal-600" />
                          </div>
                          <span className="text-foreground/80 text-sm">{text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="bg-amber-100 text-amber-700 border-amber-200 mb-4">Why Choose Us</Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              What Makes Us Different
            </h2>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
              We combine proven teaching methods with modern technology to deliver exceptional math education.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="card-hover border-border shadow-card">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4`}>
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Overview */}
      <section className="py-16 bg-teal-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="bg-teal-100 text-teal-700 border-teal-200 mb-4">Our Courses</Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Courses We Offer
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {courses.map((course) => (
              <Card key={course.subject} className="card-hover border-border shadow-card bg-white">
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="text-3xl">{course.icon}</div>
                    <div>
                      <Badge variant="secondary" className="text-xs mb-2">{course.grade}</Badge>
                      <h3 className="font-semibold text-foreground">{course.subject}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{course.boards}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/courses">
              <Button variant="outline" className="border-teal-500 text-teal-700 hover:bg-teal-50">
                View All Courses <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="bg-amber-100 text-amber-700 border-amber-200 mb-4">Testimonials</Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              What Parents & Students Say
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <Card key={t.name} className="card-hover border-border shadow-card">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-foreground/80 text-sm leading-relaxed mb-4 italic">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-teal-100 flex items-center justify-center">
                      <span className="text-sm font-semibold text-teal-700">{t.name.charAt(0)}</span>
                    </div>
                    <div>
                      <div className="font-semibold text-foreground text-sm">{t.name}</div>
                      <div className="text-xs text-muted-foreground">{t.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-teal-700 to-teal-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Ready to Excel in Mathematics?
          </h2>
          <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
            Book a free 1-day demo class and experience our unique cognitive learning approach firsthand.
            No commitment required!
          </p>
          <Link to="/demo">
            <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white border-0 text-base px-10 py-6 rounded-xl shadow-lg">
              Book Your Free Demo Class
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
