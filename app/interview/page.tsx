"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Mic, Square, Trash2, Send, Briefcase, Clock3 } from "lucide-react";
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

  const progressValue = questions.length ? ((currentQuestion + 1) / questions.length) * 100 : 0;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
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

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <Badge className="rounded-full bg-emerald-100 px-4 py-1 text-emerald-700 hover:bg-emerald-100">
              Practice Interview
            </Badge>
            <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950">
              Question {questions.length ? currentQuestion + 1 : 0} of {questions.length}
            </h1>
            <p className="mt-2 max-w-2xl text-base leading-7 text-slate-600">
              Answer clearly and focus on your own contribution, decisions, and outcomes.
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

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <Card className="rounded-[2rem] border-slate-200 shadow-sm">
            <CardContent className="space-y-6 p-8">
              <div className="rounded-3xl border border-rose-200 bg-rose-50 p-4 text-sm leading-6 text-rose-700">
                Please avoid refreshing or going backward during the interview session so your progress is not lost.
              </div>

              <div className="space-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Current Question
                </p>
                <h2 className="text-2xl font-bold leading-tight text-slate-950">
                  {questions[currentQuestion] || "No questions generated yet."}
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Interview Type</p>
                  <p className="mt-1 font-semibold text-slate-900">{interviewType}</p>
                </div>

                <div className="rounded-3xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Difficulty</p>
                  <p className="mt-1 font-semibold text-slate-900">{difficulty}</p>
                </div>

                <div className="rounded-3xl bg-slate-50 p-4">
                  <div className="flex items-center gap-2">
                    <Clock3 className="h-4 w-4 text-emerald-600" />
                    <p className="text-sm text-slate-500">Time</p>
                  </div>
                  <p className="mt-1 font-semibold text-slate-900">02:15</p>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-semibold text-slate-700">Write your answer</label>
                <Textarea
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Start speaking or type your answer here..."
                  className="min-h-[260px] rounded-3xl border-slate-200 p-4 text-base"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <Button className="rounded-2xl bg-emerald-500 text-white hover:bg-emerald-600">
                  <Mic className="mr-2 h-4 w-4" />
                  Start
                </Button>

                <Button className="rounded-2xl bg-rose-500 text-white hover:bg-rose-600">
                  <Square className="mr-2 h-4 w-4" />
                  Stop
                </Button>

                <Button variant="secondary" className="rounded-2xl" onClick={() => setAnswer("")}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Clear
                </Button>

                <Link href="/feedback">
                  <Button variant="secondary" className="rounded-2xl">
                    <Send className="mr-2 h-4 w-4" />
                    Submit Answer
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-0 bg-slate-950 text-white shadow-sm">
            <CardContent className="flex h-full flex-col gap-6 p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-400">AI Interviewer</p>
                  <h3 className="mt-2 text-2xl font-bold">Live Practice View</h3>
                </div>

                <Badge className="rounded-full bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/20">
                  Active Session
                </Badge>
              </div>

              <div className="flex-1 rounded-[1.75rem] border border-slate-800 bg-slate-900 p-5">
                <div className="flex h-full flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-slate-700 bg-slate-950 text-center">
                  <Avatar className="h-24 w-24 border border-slate-700 bg-emerald-500/10">
                    <AvatarFallback className="bg-transparent text-2xl font-bold text-emerald-300">
                      AI
                    </AvatarFallback>
                  </Avatar>

                  <h4 className="mt-5 text-xl font-semibold">Interview Assistant</h4>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-slate-400">
                    This area can later show a webcam feed, animated avatar, or speaking indicator for the AI interviewer.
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
                  <p className="text-sm text-slate-400">Question Style</p>
                  <p className="mt-1 font-semibold">AI Generated</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}