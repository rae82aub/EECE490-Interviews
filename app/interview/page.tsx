"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Mic,
  Square,
  Trash2,
  Send,
  Briefcase,
  Clock3,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function InterviewPage() {
  const [questions, setQuestions] = useState<string[]>([]);
  const [currentQuestion] = useState(0);
  const [answer, setAnswer] = useState("");
  const [interviewType, setInterviewType] = useState("Mixed");
  const [difficulty, setDifficulty] = useState("Medium");

  useEffect(() => {
    const savedQuestions = localStorage.getItem("questions");
    const savedInterviewType = localStorage.getItem("interviewType");
    const savedDifficulty = localStorage.getItem("difficulty");

    if (savedQuestions) setQuestions(JSON.parse(savedQuestions));
    if (savedInterviewType) setInterviewType(savedInterviewType);
    if (savedDifficulty) setDifficulty(savedDifficulty);
  }, []);

  const progressValue = questions.length
    ? ((currentQuestion + 1) / questions.length) * 100
    : 0;

  return (
    <main className="app-shell">
      <header className="app-header">
        <div className="page-wrap flex items-center justify-between py-4">
          <div>
            <p className="text-xl font-black tracking-tight">InterviewPro</p>
            <p className="text-sm text-slate-500">Live interview practice</p>
          </div>

          <Link href="/setup">
            <Button variant="outline" className="rounded-2xl">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Setup
            </Button>
          </Link>
        </div>
      </header>

      <section className="page-wrap py-10">
        <div className="mb-8 grid gap-4 lg:grid-cols-[1fr_320px]">
          <div className="app-card p-6">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <Badge className="section-badge hover:bg-emerald-100">
                  Practice Interview
                </Badge>
                <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950">
                  Question {questions.length ? currentQuestion + 1 : 0} of {questions.length}
                </h1>
                <p className="mt-2 max-w-2xl text-base leading-7 text-slate-600">
                  Answer clearly, focus on your actual contribution, and explain your reasoning
                  with structure.
                </p>
              </div>

              <div className="w-full max-w-sm space-y-2">
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>Interview Progress</span>
                  <span>{Math.round(progressValue)}%</span>
                </div>
                <Progress value={progressValue} className="h-3" />
              </div>
            </div>
          </div>

          <div className="app-card p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-emerald-100 p-3">
                <Clock3 className="h-5 w-5 text-emerald-700" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Session Timer</p>
                <p className="text-xl font-bold text-slate-950">02:15</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <Card className="app-card overflow-hidden">
              <div className="border-b border-slate-200 bg-gradient-to-r from-emerald-50 to-white px-8 py-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-emerald-700">Current Prompt</p>
                    <h2 className="mt-1 text-2xl font-bold text-slate-950">
                      AI Interview Question
                    </h2>
                  </div>

                  <div className="rounded-full border border-emerald-200 bg-white px-3 py-1 text-sm font-medium text-emerald-700">
                    Live
                  </div>
                </div>
              </div>

              <CardContent className="space-y-6 p-8">
                <div className="rounded-3xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800">
                  Stay on this page during the interview to avoid losing your current progress.
                </div>

                <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50/70 p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Question
                  </p>
                  <h3 className="mt-3 text-2xl font-bold leading-tight text-slate-950">
                    {questions[currentQuestion] || "No questions generated yet."}
                  </h3>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-3xl border border-slate-200 bg-white p-4">
                    <p className="text-sm text-slate-500">Interview Type</p>
                    <p className="mt-1 font-semibold text-slate-900">{interviewType}</p>
                  </div>

                  <div className="rounded-3xl border border-slate-200 bg-white p-4">
                    <p className="text-sm text-slate-500">Difficulty</p>
                    <p className="mt-1 font-semibold text-slate-900">{difficulty}</p>
                  </div>

                  <div className="rounded-3xl border border-slate-200 bg-white p-4">
                    <div className="flex items-center gap-2">
                      <Clock3 className="h-4 w-4 text-emerald-600" />
                      <p className="text-sm text-slate-500">Answer Time</p>
                    </div>
                    <p className="mt-1 font-semibold text-slate-900">02:15</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="field-label">Your Answer</label>
                    <span className="text-sm text-slate-500">{answer.length} chars</span>
                  </div>

                  <Textarea
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Type your answer here or use voice recording. Focus on structure, impact, and your specific contribution."
                    className="min-h-[280px] rounded-[1.75rem] border-slate-200 bg-white p-5 text-base leading-7 shadow-sm focus-visible:ring-emerald-200"
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button className="primary-cta">
                    <Mic className="mr-2 h-4 w-4" />
                    Start Recording
                  </Button>

                  <Button className="h-12 rounded-2xl bg-rose-500 text-white hover:bg-rose-600">
                    <Square className="mr-2 h-4 w-4" />
                    Stop
                  </Button>

                  <Button
                    variant="secondary"
                    className="h-12 rounded-2xl"
                    onClick={() => setAnswer("")}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Clear
                  </Button>

                  <Link href="/feedback">
                    <Button variant="secondary" className="h-12 rounded-2xl">
                      <Send className="mr-2 h-4 w-4" />
                      Submit Answer
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="glass-dark">
              <CardContent className="flex h-full flex-col gap-6 p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                      AI Interviewer
                    </p>
                    <h3 className="mt-2 text-2xl font-bold">Live Practice View</h3>
                  </div>

                  <Badge className="rounded-full bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/20">
                    Active Session
                  </Badge>
                </div>

                <div className="flex-1 rounded-[1.75rem] border border-slate-800 bg-slate-900 p-5">
                  <div className="relative flex h-full min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-[1.5rem] border border-dashed border-slate-700 bg-slate-950 text-center">
                    <div className="absolute h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl" />

                    <Avatar className="relative h-24 w-24 border border-slate-700 bg-emerald-500/10">
                      <AvatarFallback className="bg-transparent text-2xl font-bold text-emerald-300">
                        AI
                      </AvatarFallback>
                    </Avatar>

                    <div className="relative mt-5 flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      Listening
                    </div>

                    <h4 className="mt-5 text-xl font-semibold">Interview Assistant</h4>
                    <p className="mt-2 max-w-xs text-sm leading-6 text-slate-400">
                      This panel can later display an avatar, speaking animation, or webcam-based interview presence.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-3xl bg-slate-900 p-4">
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-emerald-300" />
                      <p className="text-sm text-slate-400">Target Role</p>
                    </div>
                    <p className="mt-1 font-semibold">Generated From JD</p>
                  </div>

                  <div className="rounded-3xl bg-slate-900 p-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-emerald-300" />
                      <p className="text-sm text-slate-400">Question Style</p>
                    </div>
                    <p className="mt-1 font-semibold">AI Generated</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="app-card">
              <CardContent className="p-6">
                <p className="font-semibold text-slate-900">Answering tips</p>

                <div className="mt-4 space-y-3 text-sm text-slate-600">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />
                    <p>Use a clear beginning, middle, and end in your answer.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />
                    <p>Focus on your own contribution and measurable outcomes.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />
                    <p>For behavioral questions, try using the STAR structure.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}