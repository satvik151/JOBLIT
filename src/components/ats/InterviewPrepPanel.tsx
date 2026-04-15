"use client";

import { AIButton } from "@/components/builder/AIButton";
import { useResumeStore } from "@/hooks/useResumeStore";
import { Loader2 } from "lucide-react";

export function InterviewPrepPanel() {
  const resumeData = useResumeStore((s) => s.resumeData);
  const interviewPrep = useResumeStore((s) => s.interviewPrep) ?? { loading: false, items: [] };
  const setInterviewPrepItems = useResumeStore((s) => s.setInterviewPrepItems);
  const setInterviewPrepLoading = useResumeStore((s) => s.setInterviewPrepLoading);

  const handleGenerate = async () => {
    setInterviewPrepLoading(true);
    try {
      const response = await fetch("/api/generate-interview-prep", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeData }),
      });
      const data = await response.json();
      if (data.items) {
        setInterviewPrepItems(data.items);
      }
    } catch (error) {
      console.error("Failed to generate interview prep:", error);
    } finally {
      setInterviewPrepLoading(false);
    }
  };

  return (
    <div className="space-y-4 p-1">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Generate questions and STAR-based answers from your resume.
        </p>
        <AIButton
          label="Generate"
          onEnhance={handleGenerate}
          disabled={interviewPrep.loading}
        />
      </div>

      {interviewPrep.loading && (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
        </div>
      )}

      {!interviewPrep.loading && interviewPrep.items.length === 0 && (
        <div className="py-8 text-center text-sm text-slate-400">
          Click "Generate" to get started.
        </div>
      )}

      {!interviewPrep.loading && interviewPrep.items.length > 0 && (
        <div className="space-y-6">
          {interviewPrep.items.map((item, index) => (
            <div key={index} className="space-y-2">
              <p className="font-semibold text-slate-800">{item.question}</p>
              <p className="whitespace-pre-wrap text-sm text-slate-600">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
