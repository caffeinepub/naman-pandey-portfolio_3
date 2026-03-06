import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitMessage } from "@/hooks/useQueries";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Code2,
  ExternalLink,
  GraduationCap,
  Instagram,
  Languages,
  Linkedin,
  Loader2,
  Mail,
  Menu,
  MessageCircle,
  Music,
  Phone,
  Rss,
  Signal,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  type Easing,
  type Variants,
  motion,
} from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

/* ─── Data ─────────────────────────────────────────────── */

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "signal", label: "Signal Me" },
  { id: "contact", label: "Contact" },
];

const SKILLS_TECH = [
  "C",
  "C++",
  "Python",
  "Data Structures",
  "Algorithms",
  "AI/ML Fundamentals",
];
const SKILLS_SOFT = [
  "Public Speaking",
  "Content Writing",
  "Teaching",
  "Leadership",
  "Communication",
  "Team Collaboration",
];
const LANGUAGES = ["English", "Hindi"];

/* ─── Sub-components ────────────────────────────────────── */

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("about");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      // Update active section
      const sections = NAV_LINKS.map((l) => document.getElementById(l.id));
      const current = sections.findLastIndex(
        (s) => s && s.getBoundingClientRect().top <= 100,
      );
      if (current >= 0) setActive(NAV_LINKS[current].id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-card border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 group"
          aria-label="Back to top"
        >
          <div className="w-9 h-9 rounded-full gradient-teal flex items-center justify-center shadow-teal">
            <span className="text-white font-cabinet font-bold text-sm tracking-tight">
              NP
            </span>
          </div>
          <span
            className={`font-display font-semibold text-lg transition-colors ${
              scrolled ? "text-foreground" : "text-foreground"
            }`}
          >
            Naman Pandey
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              data-ocid={`nav.${link.id}_link`}
              onClick={() => scrollTo(link.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium font-cabinet transition-all duration-200 ${
                active === link.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-white/95 backdrop-blur-md border-b border-border"
          >
            <nav className="px-6 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  data-ocid={`nav.${link.id}_link`}
                  onClick={() => {
                    scrollTo(link.id);
                    setMobileOpen(false);
                  }}
                  className={`px-4 py-3 rounded-lg text-sm font-medium font-cabinet text-left transition-all duration-200 ${
                    active === link.id
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function HeroSection() {
  const easeOut: Easing = "easeOut";
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.12, duration: 0.6, ease: easeOut },
    }),
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden gradient-hero"
    >
      {/* Background art */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "url(/assets/generated/portfolio-hero-bg.dim_1200x800.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Decorative blobs */}
      <div
        className="absolute top-20 right-10 w-72 h-72 rounded-full opacity-20 blur-3xl"
        style={{ background: "oklch(0.5 0.12 185)" }}
      />
      <div
        className="absolute bottom-20 left-10 w-56 h-56 rounded-full opacity-15 blur-3xl"
        style={{ background: "oklch(0.65 0.12 185)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            {/* Eyebrow */}
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/8 mb-6"
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ background: "oklch(0.5 0.12 185)" }}
              />
              <span className="text-sm font-cabinet font-medium text-primary">
                Open to opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="font-display font-bold leading-none text-balance mb-4"
              style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
            >
              Hi, I'm{" "}
              <span
                className="relative"
                style={{ color: "oklch(0.45 0.1 185)" }}
              >
                Naman
                <span
                  className="absolute -bottom-1 left-0 right-0 h-1 rounded-full opacity-60"
                  style={{ background: "oklch(0.65 0.12 185)" }}
                />
              </span>
              <br />
              Pandey
            </motion.h1>

            {/* Title */}
            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="font-cabinet text-lg text-muted-foreground mb-4 font-medium"
            >
              B.Tech Computer Science with AI/ML · SRM AP University
            </motion.p>

            {/* Bio */}
            <motion.p
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-base leading-relaxed text-muted-foreground mb-8 max-w-lg text-balance"
            >
              Computer Science student and literary enthusiast with foundational
              skills in C, C++, and Python. Combining technical aptitude with
              exceptional soft skills to lead projects and communicate value to
              diverse audiences.
            </motion.p>

            {/* CTAs */}
            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap gap-3"
            >
              <Button
                data-ocid="hero.primary_button"
                size="lg"
                className="gradient-teal text-white font-cabinet font-semibold shadow-teal hover:shadow-teal-lg hover:opacity-90 transition-all duration-200 rounded-xl px-7"
                onClick={() => scrollTo("contact")}
              >
                Contact Me
              </Button>
              <Button
                data-ocid="hero.secondary_button"
                size="lg"
                variant="outline"
                className="font-cabinet font-semibold border-primary/40 text-primary hover:bg-primary/8 rounded-xl px-7 gap-2"
                onClick={() =>
                  window.open(
                    "https://www.linkedin.com/in/naman-pandey-5b891a350",
                    "_blank",
                  )
                }
              >
                <Linkedin className="w-4 h-4" />
                View LinkedIn
                <ExternalLink className="w-3 h-3 opacity-60" />
              </Button>
            </motion.div>
          </div>

          {/* Avatar card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Main avatar circle */}
              <div className="w-56 h-56 md:w-72 md:h-72 rounded-full gradient-teal flex items-center justify-center shadow-teal-lg relative overflow-hidden">
                {/* Pattern overlay */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 30% 30%, white 1px, transparent 1px), radial-gradient(circle at 70% 70%, white 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />
                <span
                  className="font-display font-bold text-white relative z-10"
                  style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}
                >
                  NP
                </span>
              </div>

              {/* Floating stat cards */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="absolute -bottom-4 -left-8 bg-white rounded-2xl px-4 py-3 shadow-card-hover border border-border flex items-center gap-2"
              >
                <Code2 className="w-4 h-4 text-primary" />
                <span className="text-xs font-cabinet font-semibold text-foreground">
                  C · C++ · Python
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.75, duration: 0.5 }}
                className="absolute -top-4 -right-8 bg-white rounded-2xl px-4 py-3 shadow-card-hover border border-border flex items-center gap-2"
              >
                <GraduationCap className="w-4 h-4 text-primary" />
                <span className="text-xs font-cabinet font-semibold text-foreground">
                  AI/ML Track
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        >
          <span className="text-xs font-cabinet text-muted-foreground uppercase tracking-widest">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 1.5,
              ease: "easeInOut",
            }}
          >
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 40 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-12">
            <div className="w-10 h-10 rounded-xl gradient-teal flex items-center justify-center shadow-teal">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs font-cabinet font-semibold text-primary uppercase tracking-widest mb-0.5">
                Get to know me
              </p>
              <h2 className="font-display text-3xl font-bold text-foreground">
                About Me
              </h2>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Bio */}
            <div className="space-y-5">
              <p className="text-base leading-relaxed text-muted-foreground">
                I'm a Computer Science student at{" "}
                <strong className="text-foreground font-semibold">
                  SRM AP University
                </strong>{" "}
                pursuing a B.Tech specialization in Artificial Intelligence &
                Machine Learning. My academic journey blends rigorous
                programming foundations with a genuine passion for communication
                and ideas.
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                Beyond code, I'm a{" "}
                <strong className="text-foreground font-semibold">
                  literary enthusiast
                </strong>{" "}
                and experienced educator — having taught in the NGO sector where
                I learned that explaining complex ideas simply is one of the
                most valuable skills a technologist can have.
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                I thrive at the intersection of technical precision and
                human-centered communication, bringing projects to life through
                both code and compelling narrative.
              </p>

              {/* Writing Services paragraphs */}
              <p className="text-base leading-relaxed text-muted-foreground">
                I offer comprehensive{" "}
                <strong className="text-foreground font-semibold">
                  writing services
                </strong>{" "}
                across a diverse range of formats, including{" "}
                <strong className="text-foreground font-semibold">blogs</strong>
                , compelling{" "}
                <strong className="text-foreground font-semibold">
                  stories
                </strong>
                , insightful{" "}
                <strong className="text-foreground font-semibold">
                  articles
                </strong>
                , and{" "}
                <strong className="text-foreground font-semibold">
                  lyrical content
                </strong>
                .
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                I am a highly{" "}
                <strong className="text-foreground font-semibold">
                  focused and driven writer
                </strong>
                , dedicating my expertise to clients who demand the most{" "}
                <strong className="text-foreground font-semibold">
                  impactful and precise language
                </strong>{" "}
                to articulate their complex thoughts and sophisticated ideas.
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                My{" "}
                <strong className="text-foreground font-semibold">
                  poetry
                </strong>{" "}
                is designed for an audience with a deep capacity for{" "}
                <strong className="text-foreground font-semibold">
                  nuance and emotional depth
                </strong>
                , those who have traversed challenging paths and seek a powerful
                expression of their{" "}
                <strong className="text-foreground font-semibold">
                  transformative experiences
                </strong>
                .
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                My{" "}
                <strong className="text-foreground font-semibold">
                  narrative work
                </strong>{" "}
                is grounded in{" "}
                <strong className="text-foreground font-semibold">
                  acute observation, personal experience, and profound empathy
                </strong>
                . My stories are often characterised by a rich vein of{" "}
                <strong className="text-foreground font-semibold">
                  unvarnished truth, hard-won wisdom
                </strong>
                , and exploration of complex, sometimes suppressed, themes,
                offering a{" "}
                <strong className="text-foreground font-semibold">
                  distinctive perspective
                </strong>{" "}
                that resonates deeply.
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                I am an{" "}
                <strong className="text-foreground font-semibold">
                  adaptable and versatile writer
                </strong>
                , capable of mastering any topic or tone required. I don't
                operate on a formulaic input/output model — instead, I function
                as a{" "}
                <strong className="text-foreground font-semibold">
                  resource pool of deep creative and intellectual capital
                </strong>
                .
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                Consider me a{" "}
                <strong className="text-foreground font-semibold">
                  strategic partner
                </strong>{" "}
                — you can draw on my full capacity for{" "}
                <strong className="text-foreground font-semibold">
                  exceptional writing
                </strong>
                , provided the project's scope and quality align with the{" "}
                <strong className="text-foreground font-semibold">
                  high value of my expertise
                </strong>
                .
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                I am ready to engage in{" "}
                <strong className="text-foreground font-semibold">
                  impactful projects
                </strong>{" "}
                that are mutually rewarding and allow for the{" "}
                <strong className="text-foreground font-semibold">
                  full expression of my craft
                </strong>
                .
              </p>

              {/* Contact chips */}
              <div className="flex flex-wrap gap-3 pt-4">
                <a
                  href="mailto:Namanthepandey@gmail.com"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-cabinet font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-200 group"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Namanthepandey@gmail.com
                </a>
                <a
                  href="tel:+919560365393"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-cabinet font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                >
                  <Phone className="w-3.5 h-3.5" />
                  +91 9560365393
                </a>
              </div>
            </div>

            {/* Languages & Quick facts */}
            <div className="space-y-6">
              <div className="bg-background rounded-2xl border border-border p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Languages className="w-4 h-4 text-primary" />
                  <h3 className="font-cabinet font-semibold text-foreground text-sm uppercase tracking-wide">
                    Languages
                  </h3>
                </div>
                <div className="flex gap-3">
                  {LANGUAGES.map((lang) => (
                    <div
                      key={lang}
                      className="flex-1 flex flex-col items-center gap-1 py-4 rounded-xl bg-white border border-border hover:border-primary/40 transition-colors"
                    >
                      <span className="text-xl">
                        {lang === "English" ? "🇬🇧" : "🇮🇳"}
                      </span>
                      <span className="text-sm font-cabinet font-semibold text-foreground">
                        {lang}
                      </span>
                      <span className="text-xs text-muted-foreground font-cabinet">
                        Fluent
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-background rounded-2xl border border-border p-6">
                <h3 className="font-cabinet font-semibold text-foreground text-sm uppercase tracking-wide mb-4">
                  Quick Facts
                </h3>
                <div className="space-y-3">
                  {[
                    { label: "Degree", value: "B.Tech CS (AI/ML)" },
                    { label: "University", value: "SRM AP University" },
                    { label: "Year", value: "2025 – Present" },
                    { label: "Location", value: "India" },
                  ].map((fact) => (
                    <div
                      key={fact.label}
                      className="flex items-center justify-between py-2 border-b border-border last:border-0"
                    >
                      <span className="text-sm font-cabinet text-muted-foreground">
                        {fact.label}
                      </span>
                      <span className="text-sm font-cabinet font-semibold text-foreground">
                        {fact.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function EducationSection() {
  const educationItems = [
    {
      index: 1,
      school: "SRM AP University",
      degree: "Bachelor of Technology",
      field: "Computer Science with AI/ML Specification",
      period: "2025 – Present",
      status: "ongoing",
      icon: "🎓",
      highlights: [
        "Specialization in Artificial Intelligence & Machine Learning",
        "Core subjects: Data Structures, Algorithms, Programming Fundamentals",
        "Active engagement in technical projects and student initiatives",
      ],
    },
    {
      index: 2,
      school: "Plato Public School",
      degree: "Senior Secondary (Class XII)",
      field: "PCM + Computer Science — CBSE Board",
      period: "Completed",
      status: "completed",
      icon: "🏫",
      highlights: [
        "Stream: Physics, Chemistry, Mathematics with Computer Science",
        "CBSE Board examination",
        "Strong foundation in analytical and computational thinking",
      ],
    },
  ];

  return (
    <section id="education" className="py-24 section-alt">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 30 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <div className="w-10 h-10 rounded-xl gradient-teal flex items-center justify-center shadow-teal">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-xs font-cabinet font-semibold text-primary uppercase tracking-widest mb-0.5">
              Academic background
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground">
              Education
            </h2>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-5 md:left-8 top-0 bottom-0 w-px hidden md:block"
            style={{ background: "oklch(0.5 0.12 185 / 0.3)" }}
          />

          <div className="space-y-8">
            {educationItems.map((item, i) => (
              <motion.div
                key={item.index}
                data-ocid={`education.item.${item.index}`}
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: -30 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative"
              >
                {/* Timeline dot (desktop) */}
                <div className="absolute left-5 md:left-8 top-8 w-3 h-3 rounded-full gradient-teal shadow-teal hidden md:block -translate-x-1.5" />

                <Card className="ml-0 md:ml-20 shadow-card hover:shadow-card-hover transition-shadow duration-300 border-border overflow-hidden group">
                  <CardContent className="p-0">
                    <div className="flex flex-col sm:flex-row">
                      {/* Left accent */}
                      <div className="sm:w-1 w-full h-1 sm:h-auto rounded-t sm:rounded-l sm:rounded-t-none gradient-teal flex-shrink-0" />

                      <div className="p-6 flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                          <div className="flex items-start gap-3">
                            <span className="text-2xl mt-0.5">{item.icon}</span>
                            <div>
                              <h3 className="font-display font-bold text-xl text-foreground group-hover:text-primary transition-colors">
                                {item.school}
                              </h3>
                              <p className="font-cabinet font-semibold text-primary text-sm mt-0.5">
                                {item.degree}
                              </p>
                              <p className="font-cabinet text-sm text-muted-foreground mt-0.5">
                                {item.field}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <Badge
                              variant={
                                item.status === "ongoing"
                                  ? "default"
                                  : "secondary"
                              }
                              className={`font-cabinet text-xs px-3 py-1 rounded-full ${
                                item.status === "ongoing"
                                  ? "gradient-teal text-white border-0 shadow-teal"
                                  : "bg-muted text-muted-foreground border-border"
                              }`}
                            >
                              {item.period}
                            </Badge>
                          </div>
                        </div>

                        {/* Highlights */}
                        <ul className="space-y-2">
                          {item.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-start gap-2 text-sm text-muted-foreground font-cabinet"
                            >
                              <span
                                className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                                style={{ background: "oklch(0.5 0.12 185)" }}
                              />
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 30 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <div className="w-10 h-10 rounded-xl gradient-teal flex items-center justify-center shadow-teal">
            <Code2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-xs font-cabinet font-semibold text-primary uppercase tracking-widest mb-0.5">
              What I bring
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground">
              Skills
            </h2>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Technical */}
          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-background rounded-2xl border border-border p-8"
          >
            <div className="flex items-center gap-2 mb-6">
              <div
                className="w-2 h-6 rounded-full"
                style={{ background: "oklch(0.5 0.12 185)" }}
              />
              <h3 className="font-cabinet font-bold text-lg text-foreground">
                Technical Skills
              </h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {SKILLS_TECH.map((skill, i) => (
                <motion.div
                  key={skill}
                  whileInView={{ opacity: 1, scale: 1 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                >
                  <Badge
                    variant="outline"
                    className="px-4 py-2 text-sm font-cabinet font-semibold border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200 cursor-default rounded-xl"
                  >
                    {skill}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Soft skills */}
          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-background rounded-2xl border border-border p-8"
          >
            <div className="flex items-center gap-2 mb-6">
              <div
                className="w-2 h-6 rounded-full"
                style={{ background: "oklch(0.65 0.1 185)" }}
              />
              <h3 className="font-cabinet font-bold text-lg text-foreground">
                Soft Skills
              </h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {SKILLS_SOFT.map((skill, i) => (
                <motion.div
                  key={skill}
                  whileInView={{ opacity: 1, scale: 1 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                >
                  <Badge
                    variant="secondary"
                    className="px-4 py-2 text-sm font-cabinet font-semibold bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-200 cursor-default rounded-xl border-secondary"
                  >
                    {skill}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Extra highlight strip */}
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 30 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 rounded-2xl overflow-hidden"
        >
          <div
            className="p-8 relative"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.45 0.1 185) 0%, oklch(0.35 0.1 200) 100%)",
            }}
          >
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)",
                backgroundSize: "30px 30px",
              }}
            />
            <div className="relative grid sm:grid-cols-3 gap-6 text-white">
              {[
                { stat: "3+", label: "Programming Languages" },
                { stat: "NGO", label: "Teaching Experience" },
                { stat: "AI/ML", label: "Specialization Track" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="font-display font-bold text-4xl mb-1 opacity-95">
                    {item.stat}
                  </div>
                  <div className="font-cabinet text-sm opacity-80 font-medium">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SignalSection() {
  const links = [
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9560365393",
      href: "tel:+919560365393",
      color: "oklch(0.5 0.12 185)",
    },
    {
      icon: Mail,
      label: "Email",
      value: "namanthepandey@gmail.com",
      href: "mailto:namanthepandey@gmail.com",
      color: "oklch(0.5 0.12 185)",
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: "@naman.0831",
      href: "https://www.instagram.com/naman.0831/",
      color: "oklch(0.55 0.18 340)",
    },
    {
      icon: Rss,
      label: "Blog",
      value: "Remembering With Me",
      href: "https://rememberingwithme.blogspot.com/2025/03/a-cinematic-canvas-maybe.html",
      color: "oklch(0.6 0.15 60)",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "naman-pandey-5b891a350",
      href: "https://www.linkedin.com/in/naman-pandey-5b891a350",
      color: "oklch(0.45 0.12 240)",
    },
    {
      icon: Music,
      label: "Spotify",
      value: "Naman's Playlist",
      href: "https://open.spotify.com/user/31t4s2l3iicxy5mmtlmjo5q534ya?si=9xWnuoGFR4y48oE9ABqILw",
      color: "oklch(0.55 0.18 145)",
    },
  ];

  return (
    <section id="signal" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 30 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-4"
        >
          <div className="w-10 h-10 rounded-xl gradient-teal flex items-center justify-center shadow-teal">
            <Signal className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-xs font-cabinet font-semibold text-primary uppercase tracking-widest mb-0.5">
              Find me everywhere
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground">
              Signal Me
            </h2>
          </div>
        </motion.div>

        <motion.p
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-base text-muted-foreground font-cabinet mb-12 max-w-xl"
        >
          Reach me on any channel — whether it's a quick call, a DM, or a deep
          dive into my writing.
        </motion.p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {links.map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              data-ocid={`signal.${item.label.toLowerCase()}_link`}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 30 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group flex items-center gap-4 p-5 rounded-2xl border border-border bg-background hover:border-primary/30 hover:shadow-card-hover transition-all duration-200"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                style={{ background: item.color }}
              >
                <item.icon className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-cabinet text-muted-foreground uppercase tracking-wide mb-0.5">
                  {item.label}
                </div>
                <div className="text-sm font-cabinet font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                  {item.value}
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-60 ml-auto flex-shrink-0 transition-opacity duration-200" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const { mutate, isPending, isError, reset } = useSubmitMessage();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    mutate(
      { name: name.trim(), email: email.trim(), message: message.trim() },
      {
        onSuccess: () => {
          setSubmitted(true);
          setName("");
          setEmail("");
          setMessage("");
          toast.success("Message sent! I'll get back to you soon.");
        },
        onError: () => {
          toast.error("Something went wrong. Please try again.");
        },
      },
    );
  }

  return (
    <section id="contact" className="py-24 section-alt">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 30 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <div className="w-10 h-10 rounded-xl gradient-teal flex items-center justify-center shadow-teal">
            <Mail className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-xs font-cabinet font-semibold text-primary uppercase tracking-widest mb-0.5">
              Let's connect
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground">
              Get in Touch
            </h2>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact info */}
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -30 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <p className="text-base text-muted-foreground leading-relaxed font-cabinet">
              Whether you have an opportunity, want to collaborate on a project,
              or simply want to say hello — I'd love to hear from you. I'll do
              my best to respond promptly.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "Namanthepandey@gmail.com",
                  href: "mailto:Namanthepandey@gmail.com",
                },
                {
                  icon: Phone,
                  label: "Phone",
                  value: "+91 9560365393",
                  href: "tel:+919560365393",
                },
                {
                  icon: Linkedin,
                  label: "LinkedIn",
                  value: "naman-pandey-5b891a350",
                  href: "https://www.linkedin.com/in/naman-pandey-5b891a350",
                },
              ].map((contact) => (
                <a
                  key={contact.label}
                  href={contact.href}
                  target={
                    contact.href.startsWith("http") ? "_blank" : undefined
                  }
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 bg-white rounded-xl border border-border hover:border-primary/40 hover:shadow-card transition-all duration-200 group"
                >
                  <div className="w-10 h-10 rounded-lg gradient-teal flex items-center justify-center shadow-teal flex-shrink-0">
                    <contact.icon className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-cabinet text-muted-foreground uppercase tracking-wide mb-0.5">
                      {contact.label}
                    </div>
                    <div className="text-sm font-cabinet font-semibold text-foreground group-hover:text-primary transition-colors break-all">
                      {contact.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: 30 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="shadow-card border-border overflow-hidden">
              <CardContent className="p-8">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      data-ocid="contact.success_state"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col items-center justify-center py-8 text-center"
                    >
                      <div className="w-16 h-16 rounded-full gradient-teal flex items-center justify-center shadow-teal mb-4">
                        <CheckCircle2 className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="font-display font-bold text-xl text-foreground mb-2">
                        Message Sent!
                      </h3>
                      <p className="text-sm text-muted-foreground font-cabinet mb-6">
                        Thanks for reaching out. I'll get back to you soon.
                      </p>
                      <Button
                        variant="outline"
                        className="font-cabinet rounded-xl border-primary/40 text-primary"
                        onClick={() => {
                          setSubmitted(false);
                          reset();
                        }}
                      >
                        Send Another
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      {/* Error state */}
                      <AnimatePresence>
                        {isError && (
                          <motion.div
                            data-ocid="contact.error_state"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm font-cabinet"
                          >
                            <AlertCircle className="w-4 h-4 flex-shrink-0" />
                            Something went wrong. Please try again.
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="space-y-1.5">
                        <Label
                          htmlFor="contact-name"
                          className="font-cabinet font-semibold text-sm text-foreground"
                        >
                          Name
                        </Label>
                        <Input
                          id="contact-name"
                          data-ocid="contact.name_input"
                          placeholder="Your full name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                          className="font-cabinet rounded-xl border-input focus-visible:ring-primary/40"
                          disabled={isPending}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label
                          htmlFor="contact-email"
                          className="font-cabinet font-semibold text-sm text-foreground"
                        >
                          Email
                        </Label>
                        <Input
                          id="contact-email"
                          data-ocid="contact.email_input"
                          type="email"
                          placeholder="your@email.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          className="font-cabinet rounded-xl border-input focus-visible:ring-primary/40"
                          disabled={isPending}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label
                          htmlFor="contact-message"
                          className="font-cabinet font-semibold text-sm text-foreground"
                        >
                          Message
                        </Label>
                        <Textarea
                          id="contact-message"
                          data-ocid="contact.textarea"
                          placeholder="Tell me what's on your mind..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          required
                          rows={5}
                          className="font-cabinet rounded-xl border-input focus-visible:ring-primary/40 resize-none"
                          disabled={isPending}
                        />
                      </div>

                      <Button
                        data-ocid="contact.submit_button"
                        type="submit"
                        className="w-full gradient-teal text-white font-cabinet font-semibold shadow-teal hover:shadow-teal-lg hover:opacity-90 transition-all duration-200 rounded-xl h-12"
                        disabled={isPending}
                      >
                        {isPending ? (
                          <>
                            <Loader2
                              className="w-4 h-4 mr-2 animate-spin"
                              data-ocid="contact.loading_state"
                            />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Mail className="w-4 h-4 mr-2" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-12 bg-foreground text-primary-foreground">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full gradient-teal flex items-center justify-center">
              <span className="text-white font-cabinet font-bold text-xs">
                NP
              </span>
            </div>
            <div>
              <div className="font-display font-bold text-sm text-white">
                Naman Pandey
              </div>
              <div className="text-xs font-cabinet opacity-50">
                B.Tech CS with AI/ML
              </div>
            </div>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/naman-pandey-5b891a350"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 hover:bg-primary transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:Namanthepandey@gmail.com"
              className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 hover:bg-primary transition-colors duration-200"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Caffeine attribution */}
          <p className="text-xs font-cabinet opacity-40 text-center">
            © {year}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 hover:opacity-80 transition-opacity"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ─── App ───────────────────────────────────────────────── */

export default function App() {
  return (
    <>
      <Toaster richColors position="top-right" />
      <NavBar />
      <main>
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <SignalSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
