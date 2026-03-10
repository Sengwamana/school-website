"use client";

import Link from "next/link";
import { useState } from "react";

// Material Symbol Icon component
function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { 
    label: "About Us", 
    href: "/about/history",
    children: [
      { label: "History", href: "/about/history" },
      { label: "Mission & Vision", href: "/about/mission-vision" },
      { label: "Infrastructure", href: "/about/infrastructure" },
      { label: "Community Impact", href: "/about/community-impact" },
      { label: "School Administration", href: "/about/administration" },
    ]
  },
  { 
    label: "Academics", 
    href: "/academics",
    children: [
      { label: "TVET Programs", href: "/academics/tvet" },
      { label: "Teachers", href: "/academics/teachers" },
      { label: "Library", href: "/academics/library" },
      { label: "Homework", href: "/academics/homework" },
      { label: "School Timetable", href: "/academics/timetable" },
      { label: "Assessment Timetable", href: "/academics/exams" },
      { label: "Results", href: "/academics/results" },
    ]
  },
  { 
    label: "Sports",
    href: "/sports",
    children: [
      { label: "All Sports", href: "/sports" },
      { label: "Football", href: "/sports/football" },
      { label: "Volleyball", href: "/sports/volleyball" },
      { label: "Basketball", href: "/sports/basketball" },
    ]
  },
  {
    label: "Clubs",
    href: "/clubs",
    children: [
      { label: "All Clubs", href: "/clubs" },
      { label: "Club Registration", href: "/clubs/register" },
      { label: "Debate Club", href: "/clubs/debate" },
      { label: "Robotics Club", href: "/clubs/robotics" },
      { label: "Environmental Club", href: "/clubs/environmental" },
      { label: "Music Club", href: "/clubs/music" },
      { label: "Service Club", href: "/clubs/community-service" },
    ]
  },
  { 
    label: "Admissions", 
    href: "/admissions",
    children: [
      { label: "Admission and Fees", href: "/admissions" },
      { label: "Apply Online", href: "/admissions/apply-online" },
      { label: "Opportunities", href: "/admissions/opportunities" },
    ]
  },
  { label: "Partnership", href: "/partnership" },
  { 
    label: "Media", 
    href: "/media/news",
    children: [
      { label: "News", href: "/media/news" },
      { label: "Gallery", href: "/media/gallery" },
    ]
  },
  { label: "Contact", href: "/contact" },
];

function NavDropdown({ item }: { item: NavItem }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!item.children) {
    return (
      <Link
        href={item.href}
        className="text-slate-700 text-sm font-medium hover:text-[#194cb3] transition-colors py-2"
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div 
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className="flex items-center gap-1 text-slate-700 text-sm font-medium hover:text-[#194cb3] transition-colors py-2">
        {item.label}
        <Icon name="expand_more" className="text-[16px]" />
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 pt-2 z-50">
          <div className="bg-white rounded-xl shadow-xl border border-slate-100 py-2 min-w-[200px]">
            {item.children.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                className="block px-4 py-2.5 text-sm text-slate-600 hover:text-[#194cb3] hover:bg-[#194cb3]/5 transition-colors"
              >
                {child.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md px-4 sm:px-10 py-3">
      <div className="mx-auto max-w-7xl flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#194cb3] text-white">
            <Icon name="school" className="text-[24px]" />
          </div>
          <h2 className="text-[#194cb3] text-lg font-bold leading-tight tracking-[-0.015em] hidden sm:block">
            World Mission High School
          </h2>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <nav className="flex items-center gap-8">
            {navItems.map((item) => (
              <NavDropdown key={item.label} item={item} />
            ))}
          </nav>
          <Link href="/admissions/apply-online">
            <button className="flex h-10 items-center justify-center rounded-lg bg-[#194cb3] px-5 text-sm font-bold text-white hover:bg-[#194cb3]/90 transition-colors">
              Apply Now
            </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-900"
          >
            <Icon name={mobileMenuOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-lg max-h-[80vh] overflow-y-auto">
          <nav className="flex flex-col p-4">
            {navItems.map((item) => (
              <div key={item.label}>
                {item.children ? (
                  <>
                    <button
                      onClick={() => setExpandedMobile(expandedMobile === item.label ? null : item.label)}
                      className="w-full flex items-center justify-between py-3 px-4 text-slate-700 font-medium hover:text-[#194cb3] hover:bg-slate-50 rounded-lg transition-colors"
                    >
                      {item.label}
                      <Icon 
                        name={expandedMobile === item.label ? "expand_less" : "expand_more"} 
                        className="text-[20px]" 
                      />
                    </button>
                    {expandedMobile === item.label && (
                      <div className="pl-4 pb-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-2.5 px-4 text-sm text-slate-600 hover:text-[#194cb3] hover:bg-slate-50 rounded-lg transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-3 px-4 text-slate-700 font-medium hover:text-[#194cb3] hover:bg-slate-50 rounded-lg transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <Link href="/admissions/apply-online" onClick={() => setMobileMenuOpen(false)}>
              <button className="w-full mt-4 flex h-12 items-center justify-center rounded-lg bg-[#194cb3] text-white font-bold hover:bg-[#194cb3]/90 transition-colors">
                Apply Now
              </button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
