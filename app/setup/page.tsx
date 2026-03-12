"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Upload,
  Briefcase,
  FileText,
  CheckCircle2,
  Sparkles,
  Clock3,
} from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

export default function SetupPage() {
  const router = useRouter();

  const [cvFileName, setCvFileName] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [interviewType, setInterviewType] = useState("Mixed");
  const [difficulty, setDifficulty] = useState("Medium");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!jobDescription.trim()) {
      alert("Please paste a job description first.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/generate-questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ jobDescription }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Failed to generate questions.");
        return;
      }

      localStorage.setItem("jobDescription", jobDescription);
      localStorage.setItem("interviewType", interviewType);
      localStorage.setItem("difficulty", difficulty);
      localStorage.setItem("questions", JSON.stringify(data.questions || []));

      router.push("/interview");
    } catch (error) {
      alert("Something went wrong while generating questions.");
    } finally {
      setLoading(false);
    }
  };

  const estimatedQuestions = interviewType === "Mixed" ? 6 : 5;
  const estimatedDuration =
    difficulty === "Hard"
      ? "18–22 min"
      : difficulty === "Medium"
      ? "12–16 min"
      : "8–12 min";

  return (
    <main className="app-shell relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.08),transparent_28%),radial-gradient(circle_at_top_right,rgba(15,23,42,0.04),transparent_24%)]" />

      <header className="app-header relative z-10">
        <div className="page-wrap flex items-center justify-between py-4">
          <div>
            <p className="text-xl font-black tracking-tight text-slate-950">
              InterviewPro
            </p>
            <p className="text-sm text-slate-500">Interview setup</p>
          </div>

          <Link href="/">
            <Button
              variant="outline"
              className="rounded-2xl border-slate-200 bg-white/80 text-slate-700 hover:bg-white"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back Home
            </Button>
          </Link>
        </div>
      </header>

      <section className="page-wrap relative z-10 py-14">
        <div className="page-hero">
          <Badge className="section-badge hover:bg-emerald-50">
            Personalized Interview Setup
          </Badge>

          <h1 className="hero-title max-w-4xl text-balance">
            Generate a personalized interview tailored to your target role
          </h1>

          <p className="hero-copy max-w-3xl">
            Upload your resume, paste the job description, and choose your
            preferred practice mode. We’ll prepare a focused mock interview that
            feels more realistic and role-specific.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          <Card className="app-card border-slate-200/90 bg-white/96">
            <CardContent className="space-y-8 p-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-700 shadow-sm">
                    1
                  </div>
                  <label className="text-sm font-semibold text-slate-800">
                    Upload CV
                  </label>
                </div>

                <label className="group flex min-h-[200px] cursor-pointer flex-col items-center justify-center rounded-[1.75rem] border-2 border-dashed border-slate-300 bg-gradient-to-b from-slate-50 to-white p-6 text-center transition-all duration-200 hover:border-emerald-400 hover:from-emerald-50/60 hover:to-white">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm transition group-hover:border-emerald-200 group-hover:bg-emerald-50">
                    <Upload className="h-7 w-7 text-slate-600 group-hover:text-emerald-700" />
                  </div>

                  <span className="font-semibold text-slate-800">
                    Drag and drop your CV here
                  </span>
                  <span className="mt-1 text-sm text-slate-500">
                    or click to upload a PDF file
                  </span>

                  <div className="mt-4 text-sm">
                    {cvFileName ? (
                      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 font-medium text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" />
                        {cvFileName}
                      </span>
                    ) : (
                      <span className="text-slate-500">No file selected yet</span>
                    )}
                  </div>

                  <input
                    type="file"
                    accept=".pdf"
                    className="hidden"
                    onChange={(e) =>
                      setCvFileName(e.target.files?.[0]?.name || "")
                    }
                  />
                </label>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-700 shadow-sm">
                    2
                  </div>
                  <label className="text-sm font-semibold text-slate-800">
                    Job Description
                  </label>
                </div>

                <div className="rounded-[1.75rem] border border-slate-200 bg-white shadow-sm">
                  <Textarea
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Paste the target job description here. Include the role, required skills, responsibilities, and any preferred qualifications."
                    className="min-h-[290px] rounded-[1.75rem] border-0 bg-transparent p-5 text-base leading-7 text-slate-700 shadow-none focus-visible:ring-2 focus-visible:ring-emerald-200"
                  />
                </div>

                <div className="flex items-center justify-between px-1 text-sm text-slate-500">
                  <span>
                    Tip: include responsibilities, tools, and required
                    technologies.
                  </span>
                  <span>{jobDescription.length} chars</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6 lg:sticky lg:top-8 lg:self-start">
            <Card className="app-card overflow-hidden border-slate-200/90 bg-white/96">
              <div className="border-b border-slate-200 bg-[linear-gradient(135deg,rgba(236,253,245,1)_0%,rgba(255,255,255,1)_58%,rgba(241,245,249,0.7)_100%)] px-6 py-5">
                <p className="text-sm font-semibold text-emerald-700">
                  Interview Preferences
                </p>
                <h2 className="mt-1 text-xl font-bold text-slate-950">
                  Build your session
                </h2>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Choose the style and challenge level of your mock interview.
                </p>
              </div>

              <CardContent className="space-y-6 p-6">
                <div>
                  <p className="mb-3 text-sm font-semibold text-slate-700">
                    Interview Type
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {["Technical", "Behavioral", "Mixed"].map((item) => {
                      const isActive = interviewType === item;

                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setInterviewType(item)}
                          className={`h-11 rounded-2xl border text-sm font-medium transition-all duration-200 ${
                            isActive
                              ? "border-emerald-500 bg-emerald-500 text-white shadow-[0_8px_20px_rgba(16,185,129,0.22)]"
                              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-sm font-semibold text-slate-700">
                    Difficulty
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {["Easy", "Medium", "Hard"].map((item) => {
                      const isActive = difficulty === item;

                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setDifficulty(item)}
                          className={`h-11 rounded-2xl border text-sm font-medium transition-all duration-200 ${
                            isActive
                              ? "border-slate-900 bg-slate-900 text-white shadow-[0_8px_18px_rgba(15,23,42,0.18)]"
                              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-[1.75rem] border border-slate-200 bg-[linear-gradient(180deg,rgba(248,250,252,0.92)_0%,rgba(255,255,255,0.95)_100%)] p-5">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-emerald-600" />
                    <p className="font-semibold text-slate-900">
                      Session Preview
                    </p>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
                      <p className="text-sm text-slate-500">CV</p>
                      <p className="mt-1 line-clamp-2 font-semibold text-slate-900">
                        {cvFileName || "Not uploaded"}
                      </p>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
                      <p className="text-sm text-slate-500">Job Description</p>
                      <p className="mt-1 font-semibold text-slate-900">
                        {jobDescription ? "Added" : "Missing"}
                      </p>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
                      <p className="text-sm text-slate-500">Interview Type</p>
                      <p className="mt-1 font-semibold text-slate-900">
                        {interviewType}
                      </p>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
                      <p className="text-sm text-slate-500">Difficulty</p>
                      <p className="mt-1 font-semibold text-slate-900">
                        {difficulty}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
                      <div className="flex items-center gap-2 text-slate-500">
                        <Briefcase className="h-4 w-4 text-emerald-600" />
                        <span className="text-sm">Questions</span>
                      </div>
                      <p className="mt-1 font-semibold text-slate-900">
                        {estimatedQuestions} expected
                      </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
                      <div className="flex items-center gap-2 text-slate-500">
                        <Clock3 className="h-4 w-4 text-emerald-600" />
                        <span className="text-sm">Duration</span>
                      </div>
                      <p className="mt-1 font-semibold text-slate-900">
                        {estimatedDuration}
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleGenerate}
                  disabled={loading}
                  className="h-12 w-full rounded-2xl bg-emerald-600 text-white shadow-[0_10px_24px_rgba(5,150,105,0.24)] transition hover:bg-emerald-700"
                >
                  {loading ? "Generating Interview..." : "Generate My Interview"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            <Card className="app-card border-slate-200/90 bg-white/96">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <FileText className="mt-1 h-5 w-5 text-emerald-600" />
                  <div>
                    <p className="font-semibold text-slate-900">
                      What happens next?
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      We’ll analyze the job description, prepare interview
                      questions based on your chosen mode, and move you into the
                      live practice session.
                    </p>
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