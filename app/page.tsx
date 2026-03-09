"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Brain, FileText, MessageSquare, Mic, Briefcase } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    title: "CV-Based Questions",
    description: "Generate interview questions grounded in the candidate’s actual experience and projects.",
    icon: FileText,
  },
  {
    title: "Adaptive Interview Flow",
    description: "Move from setup to live interview practice and targeted follow-up questions.",
    icon: Brain,
  },
  {
    title: "Feedback & Analysis",
    description: "Score answers and highlight strengths, gaps, and areas for improvement.",
    icon: MessageSquare,
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xl font-black tracking-tight">InterviewPro</p>
            <p className="text-sm text-slate-500">Mock interview platform</p>
          </div>

          <nav className="hidden gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="transition hover:text-slate-900">Features</a>
            <a href="#preview" className="transition hover:text-slate-900">Preview</a>
          </nav>

          <Link href="/setup">
            <Button className="rounded-2xl bg-emerald-500 text-white hover:bg-emerald-600">
              Start Interview
            </Button>
          </Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="space-y-8"
        >
          <Badge className="rounded-full bg-emerald-100 px-4 py-1 text-emerald-700 hover:bg-emerald-100">
            AI-Powered Interview Coaching
          </Badge>

          <div className="space-y-5">
            <h1 className="text-5xl font-black tracking-tight text-slate-950 sm:text-6xl">
              Have your best mock interview session.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-slate-600">
              Practice realistic interviews tailored to your CV, target role, and job description.
              Answer questions, receive feedback, and improve like a real candidate preparing for a serious interview.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link href="/setup">
              <Button size="lg" className="rounded-2xl bg-emerald-500 px-6 text-white hover:bg-emerald-600">
                Try it Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>

            <a href="#preview">
              <Button size="lg" variant="outline" className="rounded-2xl px-6">
                See Preview
              </Button>
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="rounded-2xl border-slate-200 shadow-sm">
              <CardContent className="p-5">
                <p className="text-2xl font-bold">CV</p>
                <p className="text-sm text-slate-500">Grounded question generation</p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-slate-200 shadow-sm">
              <CardContent className="p-5">
                <p className="text-2xl font-bold">JD</p>
                <p className="text-sm text-slate-500">Role-aware interview flow</p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-slate-200 shadow-sm">
              <CardContent className="p-5">
                <p className="text-2xl font-bold">AI</p>
                <p className="text-sm text-slate-500">Feedback and follow-up</p>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        <motion.div
          id="preview"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.05 }}
        >
          <Card className="overflow-hidden rounded-[2rem] border-0 bg-slate-950 shadow-2xl">
            <CardContent className="grid min-h-[520px] gap-6 p-8 text-white md:grid-cols-[1.15fr_0.85fr]">
              <div className="flex flex-col justify-between">
                <div className="space-y-4">
                  <Badge className="w-fit rounded-full bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/20">
                    Live Interview Preview
                  </Badge>

                  <div className="space-y-3">
                    <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
                      Question 1 of 4
                    </p>
                    <h3 className="text-2xl font-bold leading-tight">
                      Can you describe a project where you used Python to build a real application or solve a practical problem?
                    </h3>
                  </div>
                </div>

                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
                  <p className="mb-3 text-sm text-slate-400">Candidate Answer</p>
                  <div className="min-h-[150px] rounded-2xl border border-slate-800 bg-slate-950 p-4 text-sm leading-7 text-slate-300">
                    In one project, I built a backend service using Python and FastAPI to handle interview question generation and scoring logic...
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex-1 rounded-3xl border border-slate-800 bg-slate-900 p-4">
                  <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-slate-950">
                    <div className="space-y-3 text-center">
                      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/15">
                        <Mic className="h-9 w-9 text-emerald-300" />
                      </div>
                      <p className="font-semibold">AI Interviewer</p>
                      <p className="text-sm text-slate-400">Avatar or webcam placeholder</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-3xl bg-slate-900 p-4">
                    <p className="text-sm text-slate-400">Interview Type</p>
                    <p className="mt-1 font-semibold">Mixed</p>
                  </div>

                  <div className="rounded-3xl bg-slate-900 p-4">
                    <p className="text-sm text-slate-400">Difficulty</p>
                    <p className="mt-1 font-semibold">Medium</p>
                  </div>

                  <div className="col-span-2 rounded-3xl bg-slate-900 p-4">
                    <div className="flex items-center gap-3">
                      <Briefcase className="h-5 w-5 text-emerald-300" />
                      <p className="font-semibold">Software Engineer Interview Simulation</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
            Platform
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            A polished flow, not just a prototype
          </h2>
          <p className="max-w-2xl text-base leading-7 text-slate-600">
            Build an interview experience with clear setup, live practice, and feedback pages that feel like a real product.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="rounded-3xl border-slate-200 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription className="leading-7">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>
    </main>
  );
}