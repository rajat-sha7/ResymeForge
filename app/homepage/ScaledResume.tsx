"use client";
import React, { useLayoutEffect, useRef } from "react";
import { ResumeData, TemplateType } from "../types/resume";
import SoftwareTemplate from "../templates/SoftwareTemplate";
import ManagementTemplate from "../templates/ManagementTemplate";
import CreativeTemplate from "../templates/CreativeTemplate";
import AcademicTemplate from "../templates/AcademicTemplate";
import SalesTemplate from "../templates/SalesTemplate";
import HealthcareTemplate from "../templates/HealthcareTemplate";

const templates: Record<TemplateType, React.FC<{ data: ResumeData }>> = {
  software: SoftwareTemplate,
  management: ManagementTemplate,
  creative: CreativeTemplate,
  academic: AcademicTemplate,
  sales: SalesTemplate,
  healthcare: HealthcareTemplate,
};

// US Letter at 96dpi
const PAGE_W = 816;
const PAGE_H = 1056;

interface Props {
  template: TemplateType;
  data: ResumeData;
  /** Fraction of the page height to show (1 = whole page). */
  crop?: number;
  className?: string;
}

/** Renders a real resume template at page size and scales it to fit its container. */
const ScaledResume: React.FC<Props> = ({ template, data, crop = 1, className = "" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const Template = templates[template];

  // Measure before paint so the page never flashes at the wrong size, and write the transform
  // straight to the DOM so resizing doesn't re-render the whole resume template.
  useLayoutEffect(() => {
    const el = ref.current;
    const page = pageRef.current;
    if (!el || !page) return;
    const apply = (width: number) => {
      if (!width) return;
      page.style.transform = `scale(${width / PAGE_W})`;
      page.style.visibility = "visible";
    };
    apply(el.clientWidth);
    const ro = new ResizeObserver(([entry]) => apply(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      inert
      className={`relative overflow-hidden bg-white select-none ${className}`}
      style={{ aspectRatio: `${PAGE_W} / ${PAGE_H * crop}`, contain: "layout paint" }}
    >
      <div
        ref={pageRef}
        className="absolute left-0 top-0 origin-top-left [&>div]:!shadow-none [&>div]:!rounded-none"
        style={{ width: PAGE_W, visibility: "hidden" }}
      >
        <Template data={data} />
      </div>
    </div>
  );
};

export default ScaledResume;
