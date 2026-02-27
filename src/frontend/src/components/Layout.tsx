import React, { useState } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import LoginButton from './LoginButton';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../hooks/useQueries';
import { GraduationCap, Menu, X, BookOpen, Heart, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { identity } = useInternetIdentity();
  const { data: userProfile } = useGetCallerUserProfile();
  const location = useLocation();

  const isAuthenticated = !!identity;
  const role = userProfile?.role;

  const getDashboardLink = () => {
    if (role === 'admin') return '/admin/dashboard';
    if (role === 'parent') return '/parent/dashboard';
    if (role === 'student') return '/student/dashboard';
    return null;
  };

  const dashboardLink = getDashboardLink();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/courses', label: 'Courses' },
    { href: '/demo', label: 'Book Demo' },
  ];

  const isActive = (href: string) => location.pathname === href;

  const appId = encodeURIComponent(window.location.hostname || 'cognitive-math-online-class');

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-xs">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-lg bg-teal-gradient flex items-center justify-center shadow-sm">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <div className="font-display font-bold text-teal-700 text-sm leading-tight">Cognitive Math</div>
                <div className="text-xs text-muted-foreground leading-tight">Online Class</div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? 'bg-teal-50 text-teal-700'
                      : 'text-foreground/70 hover:text-foreground hover:bg-muted'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              {isAuthenticated && dashboardLink && (
                <Link
                  to={dashboardLink}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === dashboardLink
                      ? 'bg-teal-50 text-teal-700'
                      : 'text-foreground/70 hover:text-foreground hover:bg-muted'
                  }`}
                >
                  Dashboard
                </Link>
              )}
              {isAuthenticated && role === 'admin' && (
                <Link
                  to="/teacher/dashboard"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1 ${
                    location.pathname === '/teacher/dashboard'
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-foreground/70 hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" /> Teacher View
                </Link>
              )}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {isAuthenticated && userProfile && (
                <div className="hidden sm:flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-teal-100 flex items-center justify-center">
                    <span className="text-xs font-semibold text-teal-700">
                      {userProfile.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-foreground hidden lg:block">{userProfile.name}</span>
                </div>
              )}
              <LoginButton />
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-white px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? 'bg-teal-50 text-teal-700'
                    : 'text-foreground/70 hover:text-foreground hover:bg-muted'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated && dashboardLink && (
              <Link
                to={dashboardLink}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-lg text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-muted transition-colors"
              >
                Dashboard
              </Link>
            )}
            {isAuthenticated && role === 'admin' && (
              <Link
                to="/teacher/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-muted transition-colors"
              >
                <Eye className="w-3.5 h-3.5" /> Teacher View
              </Link>
            )}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-teal-900 text-white mt-auto">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-display font-bold text-white">Cognitive Math</div>
                  <div className="text-xs text-teal-300">Online Class</div>
                </div>
              </div>
              <p className="text-teal-200 text-sm leading-relaxed">
                Strengthening Math Through Cognitive Learning. Quality education for Grades 5–12.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link to={link.href} className="text-teal-200 hover:text-white text-sm transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-white mb-4">Contact Us</h4>
              <div className="space-y-2 text-sm text-teal-200">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>Grades 5–12 | CBSE / ICSE / Matric</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-400">📧</span>
                  <span>cognitivemathclass@gmail.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-400">📱</span>
                  <span>Available on WhatsApp</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-400">🕐</span>
                  <span>Morning & Evening Sessions (IST)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-teal-800 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-teal-300 text-sm">
              © {new Date().getFullYear()} Cognitive Math Online Class. All rights reserved.
            </p>
            <p className="text-teal-300 text-sm flex items-center gap-1">
              Built with <Heart className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 hover:text-amber-300 transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
