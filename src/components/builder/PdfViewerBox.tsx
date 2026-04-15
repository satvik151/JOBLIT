"use client";

import dynamic from "next/dynamic";
import type { ReactElement } from "react";

const PDFViewer = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFViewer),
  { ssr: false }
);

export function PdfViewerBox({ children }: { children: ReactElement }) {
  return (
    <div style={{ width: "100%", height: "70vh", minHeight: 400, background: "#f8f8f8", borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
      <PDFViewer width="100%" height="100%" showToolbar={true}>
        {children}
      </PDFViewer>
    </div>
  );
}
