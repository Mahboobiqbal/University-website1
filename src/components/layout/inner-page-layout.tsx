"use client";

import * as React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useOptionalLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface InnerPageLayoutProps {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export const InnerPageLayout: React.FC<InnerPageLayoutProps> = ({
  children,
  className,
  contentClassName,
  breadcrumbs,
}) => {
  const { language } = useOptionalLanguage();
  const pathname = usePathname() || "/";
  const segments = pathname.split("/").filter(Boolean);
  const parentLabels: Record<string, string> = {
    admissions: "Admissions",
    department: "Academics",
    departments: "Academics",
    faculties: "Academics",
    programs: "Academics",
    news: "Newsroom",
    events: "Events",
  };
  const routeLabels: Record<string, string> = {
    about: "About University",
    news: "Newsroom",
    "vice-chancellor": "Vice Chancellor",
  };
  const formatLabel = (segment: string) =>
    segment
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  const lastSegment = segments[segments.length - 1] || "University";
    const pageLabel =
    segments[0] === "department" && segments[1]
      ? `${t(language, "Department")} ${formatLabel(segments[1])}`
      : segments[0] === "programs" && segments[1]
      ? formatLabel(segments[1])
      : t(language, routeLabels[lastSegment] || formatLabel(lastSegment));
  const hasAcademicParent = ["department", "departments", "faculties", "programs"].includes(
    segments[0]
  );
  const parentLabel =
    segments[0] === "programs" && segments.length > 1
      ? t(language, "Programs")
      : hasAcademicParent || segments.length > 1
      ? t(language, parentLabels[segments[0]] ?? "")
      : undefined;
  const parentHref =
    segments[0] === "programs" && segments.length > 1
      ? "/programs"
      : segments[0] === "news" || segments[0] === "events" || segments[0] === "admissions"
      ? `/${segments[0]}`
      : "/faculties";

  return (
    <div className={cn("inner-page-layout min-h-[calc(100vh-200px)] bg-paper", className)}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="page-header-space mx-auto w-full max-w-[var(--site-max)] pb-10 sm:pb-12"
      >
        <nav aria-label="Breadcrumb" className="site-container mb-5">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-gray-500 sm:text-sm">
            {(breadcrumbs ?? [
              { label: t(language, "Home"), href: "/" },
              ...(parentLabel ? [{ label: parentLabel, href: parentHref }] : []),
              { label: pageLabel },
            ]).map((item, index) => (
              <React.Fragment key={`${item.label}-${index}`}>
                {index > 0 && (
                  <li aria-hidden="true">
                    <ChevronRight className="h-3.5 w-3.5" />
                  </li>
                )}
                <li>
                  {item.href ? (
                    <Link href={item.href} className="transition-colors hover:text-brand">
                      {item.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-brand">
                      {item.label}
                    </span>
                  )}
                </li>
              </React.Fragment>
            ))}
          </ol>
        </nav>
        <div
          className={cn(
            "inner-page-content overflow-hidden border-y border-line bg-surface shadow-soft sm:border-x sm:rounded-lg",
            contentClassName
          )}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
};