"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import type { ResumeData, ResumeTemplateId } from "@/types/resume";
import { ResumePdfDocument } from "@/components/builder/ResumePdfDocument";
import { PdfViewerBox } from "@/components/builder/PdfViewerBox";
import { ATSScorePanel } from "@/components/ats/ATSScorePanel";
import { ModernTemplateDoc } from "@/components/templates/ModernTemplate";
import { ClassicTemplateDoc } from "@/components/templates/ClassicTemplate";
import { InterviewPrepPanel } from "@/components/ats/InterviewPrepPanel";
import { resumeToPlainText } from "@/lib/resume-utils";
import { cn } from "@/lib/utils";
import type { ATSResult } from "@/hooks/useResumeStore";

const PDFDownloadLink = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFDownloadLink),
  { ssr: false }
);

type PreviewPanelProps = {
  data: ResumeData;
  template: ResumeTemplateId;
  onTemplateChange: (t: ResumeTemplateId) => void;
  jobDescription: string;
  atsResult: ATSResult | null;
  onAtsResult: (r: ATSResult) => void;
};

export function PreviewPanel({
  data,
  template,
  onTemplateChange,
  jobDescription,
  atsResult,
  onAtsResult,
}: PreviewPanelProps) {
  const doc = useMemo(
    () => <ResumePdfDocument data={data} template={template} />,
    [data, template],
  );

  const resumeText = useMemo(() => resumeToPlainText(data), [data]);
  const fileName = `${data.personalInfo.fullName || "resume"}.pdf`.replace(
    /\s+/g,
    "_",
  );

  const [activeTab, setActiveTab] = useState<"preview" | "ats" | "interview">("preview");

  return (
    <div className="flex flex-col gap-4">
      {/* Template Switcher */}
      <div className="flex items-center gap-2 self-end">
        <label htmlFor="template-select" className="text-xs text-slate-500 font-medium mr-1">Template:</label>
        <select
          id="template-select"
          value={template}
          onChange={e => onTemplateChange(e.target.value as ResumeTemplateId)}
          className="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        >
          <option value="classic">Classic</option>
          <option value="modern">Modern</option>
        </select>
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md">
        {activeTab === "preview" && (
          <div className="p-4">
            <PdfViewerBox>
              <ResumePdfDocument data={data} template={template} />
            </PdfViewerBox>
          </div>
        )}
        {activeTab === "ats" && (
          <div className="p-4">
            <ATSScorePanel
              jobDescription={jobDescription}
              resumeText={resumeText}
              result={atsResult}
              onResult={onAtsResult}
            />
          </div>
        )}
        {activeTab === "interview" && (
          <div className="p-4">
            <InterviewPrepPanel />
          </div>
        )}
      </div>
      <div className="flex gap-2 mt-4">
        <button
          type="button"
          onClick={() => setActiveTab("preview")}
          className={cn(
            "flex-1 rounded-lg border px-3 py-2 text-sm font-medium",
            activeTab === "preview"
              ? "border-indigo-600 bg-indigo-50 text-indigo-800"
              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
          )}
        >
          Preview
        </button>
        <PDFDownloadLink
          document={<ResumePdfDocument data={data} template={template} />}
          fileName={fileName}
          className="flex-1 rounded-lg border px-3 py-2 text-sm font-medium border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-center"
        >
          Download
        </PDFDownloadLink>
        <button
          type="button"
          onClick={() => setActiveTab("ats")}
          className={cn(
            "flex-1 rounded-lg border px-3 py-2 text-sm font-medium",
            activeTab === "ats"
              ? "border-indigo-600 bg-indigo-50 text-indigo-800"
              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
          )}
        >
          ATS Score
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("interview")}
          className={cn(
            "flex-1 rounded-lg border px-3 py-2 text-sm font-medium",
            activeTab === "interview"
              ? "border-indigo-600 bg-indigo-50 text-indigo-800"
              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
          )}
        >
          Interview Prep
        </button>
      </div>
    </div>
  );
}
