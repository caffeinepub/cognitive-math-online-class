import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Toaster } from '@/components/ui/sonner';
import {
  LogOut, Eye, Save, Plus, Trash2, Lock, User, PencilRuler
} from 'lucide-react';
import { type SiteContent, defaultSiteContent, saveSiteContent } from '../hooks/useSiteContent';

// Hardcoded credentials
const CREDENTIALS: Record<string, string> = {
  editor1: 'editor1pass',
  editor2: 'editor2pass',
};

const SESSION_KEY = 'siteEditorLoggedIn';

// ─────────────────────────────────────────────
// Login Screen
// ─────────────────────────────────────────────
function LoginScreen({ onLogin }: { onLogin: (username: string) => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (CREDENTIALS[username] && CREDENTIALS[username] === password) {
      sessionStorage.setItem(SESSION_KEY, username);
      onLogin(username);
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-900 via-teal-800 to-teal-700 p-4">
      <div className="w-full max-w-sm">
        {/* Branding mark */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 mb-4 shadow-xl">
            <PencilRuler className="w-8 h-8 text-amber-400" />
          </div>
          <h1 className="font-display text-2xl font-bold text-white">Site Editor</h1>
          <p className="text-teal-200 text-sm mt-1">Cognitive Math Online Class</p>
        </div>

        <Card className="shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-center text-lg text-foreground flex items-center justify-center gap-2">
              <Lock className="w-4 h-4 text-teal-600" />
              Editor Login
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-sm font-medium">
                  Username
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    className="pl-9"
                    autoComplete="username"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="pl-9"
                    autoComplete="current-password"
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-lg border border-destructive/20">
                  {error}
                </div>
              )}

              <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white mt-2">
                Login to Editor
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="text-teal-300/60 text-xs text-center mt-4">
          Authorised editors only
        </p>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Dynamic List Editor (bullets, qualifications)
// ─────────────────────────────────────────────
function ListEditor({
  label,
  items,
  onChange,
  placeholder = 'Add item…',
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
}) {
  const updateItem = (idx: number, val: string) => {
    const next = [...items];
    next[idx] = val;
    onChange(next);
  };

  const addItem = () => onChange([...items, '']);
  const removeItem = (idx: number) => onChange(items.filter((_, i) => i !== idx));

  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">{label}</Label>
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={`list-item-${idx}-${item.slice(0, 8)}`} className="flex gap-2">
            <Input
              value={item}
              onChange={(e) => updateItem(idx, e.target.value)}
              placeholder={placeholder}
              className="flex-1"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="shrink-0 text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={() => removeItem(idx)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={addItem}
        className="gap-1.5 text-teal-600 border-teal-200 hover:bg-teal-50"
      >
        <Plus className="w-3.5 h-3.5" /> Add Item
      </Button>
    </div>
  );
}

// ─────────────────────────────────────────────
// Section Save Button
// ─────────────────────────────────────────────
function SaveButton({ onClick }: { onClick: () => void }) {
  return (
    <Button
      type="button"
      onClick={onClick}
      className="bg-teal-600 hover:bg-teal-700 text-white gap-2"
    >
      <Save className="w-4 h-4" />
      Save Changes
    </Button>
  );
}

// ─────────────────────────────────────────────
// Editor Dashboard
// ─────────────────────────────────────────────
function EditorDashboard({ username, onLogout }: { username: string; onLogout: () => void }) {
  const [content, setContent] = useState<SiteContent>(() => {
    try {
      const raw = localStorage.getItem('siteContent');
      if (!raw) return { ...defaultSiteContent };
      return { ...defaultSiteContent, ...(JSON.parse(raw) as Partial<SiteContent>) };
    } catch {
      return { ...defaultSiteContent };
    }
  });

  // Local draft fields per tab — we read from `content` and allow editing
  const handleSave = (partial: Partial<SiteContent>) => {
    const updated = { ...content, ...partial };
    setContent(updated);
    saveSiteContent(updated);
    toast.success('Changes saved! Refresh the home page to see updates.');
  };

  // ── Hero ──────────────────────────────────────
  const [hero, setHero] = useState({
    heroHeadline: content.heroHeadline,
    heroSubheadline: content.heroSubheadline,
    heroTagline: content.heroTagline,
    heroDescription: content.heroDescription,
    heroCtaLabel: content.heroCtaLabel,
  });

  useEffect(() => {
    setHero({
      heroHeadline: content.heroHeadline,
      heroSubheadline: content.heroSubheadline,
      heroTagline: content.heroTagline,
      heroDescription: content.heroDescription,
      heroCtaLabel: content.heroCtaLabel,
    });
  }, [content]);

  // ── Stats ─────────────────────────────────────
  const [stats, setStats] = useState(content.stats.map((s) => ({ ...s })));
  useEffect(() => setStats(content.stats.map((s) => ({ ...s }))), [content.stats]);

  // ── About ─────────────────────────────────────
  const [aboutIntro, setAboutIntro] = useState(content.aboutIntro);
  const [aboutBullets, setAboutBullets] = useState(content.aboutBullets);
  useEffect(() => {
    setAboutIntro(content.aboutIntro);
    setAboutBullets(content.aboutBullets);
  }, [content.aboutIntro, content.aboutBullets]);

  // ── Teacher ───────────────────────────────────
  const [teacherName, setTeacherName] = useState(content.teacherName);
  const [teacherTitle, setTeacherTitle] = useState(content.teacherTitle);
  const [teacherQualifications, setTeacherQualifications] = useState(content.teacherQualifications);
  useEffect(() => {
    setTeacherName(content.teacherName);
    setTeacherTitle(content.teacherTitle);
    setTeacherQualifications(content.teacherQualifications);
  }, [content.teacherName, content.teacherTitle, content.teacherQualifications]);

  // ── Courses ───────────────────────────────────
  const [courses, setCourses] = useState(content.courses.map((c) => ({ ...c })));
  useEffect(() => setCourses(content.courses.map((c) => ({ ...c }))), [content.courses]);

  // ── Testimonials ──────────────────────────────
  const [testimonials, setTestimonials] = useState(content.testimonials.map((t) => ({ ...t })));
  useEffect(() => setTestimonials(content.testimonials.map((t) => ({ ...t }))), [content.testimonials]);

  // ── CTA ───────────────────────────────────────
  const [ctaHeading, setCtaHeading] = useState(content.ctaHeading);
  const [ctaParagraph, setCtaParagraph] = useState(content.ctaParagraph);
  useEffect(() => {
    setCtaHeading(content.ctaHeading);
    setCtaParagraph(content.ctaParagraph);
  }, [content.ctaHeading, content.ctaParagraph]);

  return (
    <div className="min-h-screen bg-muted/30">
      <Toaster />
      {/* Header bar */}
      <header className="sticky top-0 z-40 bg-teal-900 text-white border-b border-teal-800 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center border border-amber-400/30">
                <PencilRuler className="w-4 h-4 text-amber-400" />
              </div>
              <div>
                <span className="font-display font-bold text-white text-sm">Site Editor</span>
                <span className="text-teal-300 text-xs ml-2">Cognitive Math Online Class</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-teal-700 text-teal-200 border-teal-600 hidden sm:flex">
                <User className="w-3 h-3 mr-1" />
                {username}
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                className="text-teal-200 hover:text-white hover:bg-teal-800 gap-1.5"
                onClick={() => window.open('/', '_blank')}
              >
                <Eye className="w-4 h-4" />
                <span className="hidden sm:inline">Preview</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-teal-200 hover:text-white hover:bg-teal-800 gap-1.5"
                onClick={onLogout}
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Editor */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="font-display text-2xl font-bold text-foreground">Edit Home Page</h2>
          <p className="text-muted-foreground text-sm mt-1">
            Changes are saved to localStorage and appear on the home page immediately after refresh.
          </p>
        </div>

        <Tabs defaultValue="hero" className="space-y-6">
          <TabsList className="flex flex-wrap gap-1 h-auto bg-muted p-1 rounded-xl">
            {['hero', 'stats', 'about', 'teacher', 'courses', 'testimonials', 'cta'].map((tab) => (
              <TabsTrigger
                key={tab}
                value={tab}
                className="capitalize text-xs sm:text-sm px-3 py-1.5 data-[state=active]:bg-white data-[state=active]:text-teal-700 data-[state=active]:shadow-sm rounded-lg"
              >
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* ── Hero Tab ── */}
          <TabsContent value="hero">
            <Card>
              <CardHeader>
                <CardTitle className="text-base font-semibold text-foreground">Hero Section</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="heroHeadline">Main Headline</Label>
                    <Input
                      id="heroHeadline"
                      value={hero.heroHeadline}
                      onChange={(e) => setHero((p) => ({ ...p, heroHeadline: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="heroSubheadline">Sub-Headline (highlighted)</Label>
                    <Input
                      id="heroSubheadline"
                      value={hero.heroSubheadline}
                      onChange={(e) => setHero((p) => ({ ...p, heroSubheadline: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="heroTagline">Tagline (italic quote)</Label>
                  <Input
                    id="heroTagline"
                    value={hero.heroTagline}
                    onChange={(e) => setHero((p) => ({ ...p, heroTagline: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="heroDescription">Description Paragraph</Label>
                  <Textarea
                    id="heroDescription"
                    value={hero.heroDescription}
                    onChange={(e) => setHero((p) => ({ ...p, heroDescription: e.target.value }))}
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="heroCtaLabel">CTA Button Label</Label>
                  <Input
                    id="heroCtaLabel"
                    value={hero.heroCtaLabel}
                    onChange={(e) => setHero((p) => ({ ...p, heroCtaLabel: e.target.value }))}
                  />
                </div>
                <SaveButton onClick={() => handleSave(hero)} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── Stats Tab ── */}
          <TabsContent value="stats">
            <Card>
              <CardHeader>
                <CardTitle className="text-base font-semibold text-foreground">Stats Bar</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                {stats.map((stat, statPosition) => (
                  <div key={`stat-${statPosition + 1}-of-${stats.length}`} className="grid grid-cols-2 gap-4 p-4 rounded-lg bg-muted/50 border border-border">
                    <div className="space-y-2">
                      <Label htmlFor={`stat-value-${statPosition}`}>Value #{statPosition + 1}</Label>
                      <Input
                        id={`stat-value-${statPosition}`}
                        value={stat.value}
                        onChange={(e) => {
                          const next = stats.map((s, i) => (i === statPosition ? { ...s, value: e.target.value } : s));
                          setStats(next);
                        }}
                        placeholder="e.g. 500+"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`stat-label-${statPosition}`}>Label #{statPosition + 1}</Label>
                      <Input
                        id={`stat-label-${statPosition}`}
                        value={stat.label}
                        onChange={(e) => {
                          const next = stats.map((s, i) => (i === statPosition ? { ...s, label: e.target.value } : s));
                          setStats(next);
                        }}
                        placeholder="e.g. Students Taught"
                      />
                    </div>
                  </div>
                ))}
                <SaveButton onClick={() => handleSave({ stats })} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── About Tab ── */}
          <TabsContent value="about">
            <Card>
              <CardHeader>
                <CardTitle className="text-base font-semibold text-foreground">About Section</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="aboutIntro">Intro Paragraph</Label>
                  <Textarea
                    id="aboutIntro"
                    value={aboutIntro}
                    onChange={(e) => setAboutIntro(e.target.value)}
                    rows={4}
                  />
                </div>
                <ListEditor
                  label="Bullet Points"
                  items={aboutBullets}
                  onChange={setAboutBullets}
                  placeholder="Add a bullet point…"
                />
                <SaveButton onClick={() => handleSave({ aboutIntro, aboutBullets })} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── Teacher Tab ── */}
          <TabsContent value="teacher">
            <Card>
              <CardHeader>
                <CardTitle className="text-base font-semibold text-foreground">Teacher Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="teacherName">Teacher Name</Label>
                    <Input
                      id="teacherName"
                      value={teacherName}
                      onChange={(e) => setTeacherName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="teacherTitle">Title / Role</Label>
                    <Input
                      id="teacherTitle"
                      value={teacherTitle}
                      onChange={(e) => setTeacherTitle(e.target.value)}
                    />
                  </div>
                </div>
                <ListEditor
                  label="Qualifications"
                  items={teacherQualifications}
                  onChange={setTeacherQualifications}
                  placeholder="Add a qualification…"
                />
                <SaveButton onClick={() => handleSave({ teacherName, teacherTitle, teacherQualifications })} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── Courses Tab ── */}
          <TabsContent value="courses">
            <Card>
              <CardHeader>
                <CardTitle className="text-base font-semibold text-foreground">Courses</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                {courses.map((course, coursePos) => (
                  <div key={`course-editor-${coursePos + 1}`} className="p-4 rounded-lg bg-muted/50 border border-border space-y-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-2xl">{course.icon}</span>
                      <span className="text-sm font-medium text-foreground">Course {coursePos + 1}</span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label htmlFor={`course-icon-${coursePos}`}>Icon (emoji)</Label>
                        <Input
                          id={`course-icon-${coursePos}`}
                          value={course.icon}
                          onChange={(e) => {
                            const next = courses.map((c, i) => (i === coursePos ? { ...c, icon: e.target.value } : c));
                            setCourses(next);
                          }}
                          placeholder="📐"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor={`course-grade-${coursePos}`}>Grade</Label>
                        <Input
                          id={`course-grade-${coursePos}`}
                          value={course.grade}
                          onChange={(e) => {
                            const next = courses.map((c, i) => (i === coursePos ? { ...c, grade: e.target.value } : c));
                            setCourses(next);
                          }}
                          placeholder="Grade 5–8"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor={`course-subject-${coursePos}`}>Subject</Label>
                        <Input
                          id={`course-subject-${coursePos}`}
                          value={course.subject}
                          onChange={(e) => {
                            const next = courses.map((c, i) => (i === coursePos ? { ...c, subject: e.target.value } : c));
                            setCourses(next);
                          }}
                          placeholder="Foundation Maths"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor={`course-boards-${coursePos}`}>Boards / Timing</Label>
                        <Input
                          id={`course-boards-${coursePos}`}
                          value={course.boards}
                          onChange={(e) => {
                            const next = courses.map((c, i) => (i === coursePos ? { ...c, boards: e.target.value } : c));
                            setCourses(next);
                          }}
                          placeholder="CBSE / ICSE / Matric"
                        />
                      </div>
                    </div>
                  </div>
                ))}
                <SaveButton onClick={() => handleSave({ courses })} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── Testimonials Tab ── */}
          <TabsContent value="testimonials">
            <Card>
              <CardHeader>
                <CardTitle className="text-base font-semibold text-foreground">Testimonials</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                {testimonials.map((t, tPos) => (
                  <div key={`testimonial-editor-${tPos + 1}`} className="p-4 rounded-lg bg-muted/50 border border-border space-y-3">
                    <div className="text-sm font-medium text-foreground mb-1">Testimonial {tPos + 1}</div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label htmlFor={`t-name-${tPos}`}>Name</Label>
                        <Input
                          id={`t-name-${tPos}`}
                          value={t.name}
                          onChange={(e) => {
                            const next = testimonials.map((x, i) => (i === tPos ? { ...x, name: e.target.value } : x));
                            setTestimonials(next);
                          }}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor={`t-role-${tPos}`}>Role / Description</Label>
                        <Input
                          id={`t-role-${tPos}`}
                          value={t.role}
                          onChange={(e) => {
                            const next = testimonials.map((x, i) => (i === tPos ? { ...x, role: e.target.value } : x));
                            setTestimonials(next);
                          }}
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor={`t-text-${tPos}`}>Review Text</Label>
                      <Textarea
                        id={`t-text-${tPos}`}
                        value={t.text}
                        rows={3}
                        onChange={(e) => {
                          const next = testimonials.map((x, i) => (i === tPos ? { ...x, text: e.target.value } : x));
                          setTestimonials(next);
                        }}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor={`t-rating-${tPos}`}>Rating (1–5)</Label>
                      <Input
                        id={`t-rating-${tPos}`}
                        type="number"
                        min={1}
                        max={5}
                        value={t.rating}
                        onChange={(e) => {
                          const val = Math.min(5, Math.max(1, parseInt(e.target.value) || 1));
                          const next = testimonials.map((x, i) => (i === tPos ? { ...x, rating: val } : x));
                          setTestimonials(next);
                        }}
                        className="w-24"
                      />
                    </div>
                  </div>
                ))}
                <SaveButton onClick={() => handleSave({ testimonials })} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── CTA Tab ── */}
          <TabsContent value="cta">
            <Card>
              <CardHeader>
                <CardTitle className="text-base font-semibold text-foreground">Call-to-Action Section</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="ctaHeading">Heading</Label>
                  <Input
                    id="ctaHeading"
                    value={ctaHeading}
                    onChange={(e) => setCtaHeading(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ctaParagraph">Paragraph</Label>
                  <Textarea
                    id="ctaParagraph"
                    value={ctaParagraph}
                    onChange={(e) => setCtaParagraph(e.target.value)}
                    rows={3}
                  />
                </div>
                <SaveButton onClick={() => handleSave({ ctaHeading, ctaParagraph })} />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

// ─────────────────────────────────────────────
// Page root — manages auth state
// ─────────────────────────────────────────────
export default function SiteEditorPage() {
  const [loggedInUser, setLoggedInUser] = useState<string | null>(() =>
    sessionStorage.getItem(SESSION_KEY)
  );

  const handleLogin = (username: string) => setLoggedInUser(username);

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setLoggedInUser(null);
  };

  if (!loggedInUser) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return <EditorDashboard username={loggedInUser} onLogout={handleLogout} />;
}
