"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Flag } from "lucide-react";
import type { TranslationKeys } from "@/translations";
import { GITHUB_ISSUES_URL } from "@/config/constants";
import { getStorageItem } from "@/utils/storage";
import { trackReportSent } from "@/utils/analytics";

export type ReportLabels = Pick<
  TranslationKeys,
  | "reportIssue"
  | "reportIssueTitle"
  | "reportMessageLabel"
  | "reportContactLabel"
  | "reportDetailsLabel"
  | "reportSend"
  | "reportSent"
  | "reportFailed"
  | "cancel"
  | "close"
>;

interface ReportDialogProps {
  labels: ReportLabels;
  variant: "icon" | "link"; // Header button or footer link
}

type Status = "editing" | "sending" | "sent" | "failed";

// What helps to reproduce a problem; never the practiced or custom text
const getDetails = () => ({
  page: window.location.pathname,
  layout: getStorageItem("layoutId") ?? "",
  theme: document.documentElement.classList.contains("dark") ? "dark" : "light",
  browser: navigator.userAgent,
});

/** Button that opens a form for reporting a problem to the author */
export function ReportDialog({ labels, variant }: ReportDialogProps) {
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [details, setDetails] = useState<ReturnType<typeof getDetails> | null>(null);
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("editing");
  const isOpen = details !== null;

  useEffect(() => {
    if (isOpen) dialogRef.current?.showModal();
  }, [isOpen]);

  const open = () => {
    setStatus("editing");
    setDetails(getDetails());
  };

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || status === "sending") return;
    setStatus("sending");
    try {
      const response = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, contact, website, ...details }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setStatus("sent");
      setMessage("");
      trackReportSent();
    } catch {
      setStatus("failed");
    }
  };

  const fieldClass =
    "mt-1 w-full rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-2 font-normal text-gray-900 dark:text-white focus:border-indigo-500 focus:outline-none";
  const secondaryButton =
    "px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-600 cursor-pointer transition-colors";

  return (
    <>
      {variant === "icon" ? (
        <button
          type="button"
          data-testid="report-button"
          onClick={open}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer text-gray-900 dark:text-white transition-colors"
          title={labels.reportIssue}
          aria-label={labels.reportIssue}
        >
          <Flag size={20} />
        </button>
      ) : (
        <button type="button" data-testid="report-link" onClick={open} className="hover:underline cursor-pointer">
          {labels.reportIssue}
        </button>
      )}

      {details && (
        <dialog
          ref={dialogRef}
          data-testid="report-dialog"
          aria-labelledby={`${id}-title`}
          onClose={() => setDetails(null)}
          className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl bg-white dark:bg-gray-800 p-6 text-start text-base text-gray-900 dark:text-gray-100 shadow-2xl backdrop:bg-black/50"
        >
          <h2 id={`${id}-title`} className="mb-4 text-xl font-bold">
            {labels.reportIssue}
          </h2>

          {status === "sent" ? (
            <>
              <p role="status" className="mb-6">
                {labels.reportSent}
              </p>
              <div className="flex justify-end">
                <button type="button" autoFocus onClick={() => dialogRef.current?.close()} className={secondaryButton}>
                  {labels.close}
                </button>
              </div>
            </>
          ) : (
            <form onSubmit={send} className="flex flex-col gap-4">
              <label className="text-sm font-medium">
                {labels.reportMessageLabel}
                <textarea
                  data-testid="report-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={2000}
                  rows={5}
                  required
                  autoFocus
                  className={fieldClass}
                />
              </label>
              <label className="text-sm font-medium">
                {labels.reportContactLabel}
                <input
                  data-testid="report-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  maxLength={200}
                  className={fieldClass}
                />
              </label>
              {/* Spam trap: invisible to people, filled in by bots */}
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div className="text-xs text-gray-600 dark:text-gray-400">
                <p className="font-medium">{labels.reportDetailsLabel}</p>
                <p dir="ltr" className="break-words">
                  {[details.page, details.layout, details.theme, details.browser].filter(Boolean).join(" · ")}
                </p>
              </div>
              {status === "failed" && (
                <p role="alert" className="text-sm text-red-700 dark:text-red-400">
                  {labels.reportFailed}{" "}
                  <a href={GITHUB_ISSUES_URL} target="_blank" rel="noopener noreferrer" className="underline">
                    {labels.reportIssueTitle}
                  </a>
                </p>
              )}
              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => dialogRef.current?.close()} className={secondaryButton}>
                  {labels.cancel}
                </button>
                <button
                  type="submit"
                  data-testid="report-send"
                  disabled={!message.trim() || status === "sending"}
                  className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  {labels.reportSend}
                </button>
              </div>
            </form>
          )}
        </dialog>
      )}
    </>
  );
}
