import type { TranslationKeys } from "@/translations";
import type { ReportLabels } from "@/components/ReportDialog";

/** Only the report form's texts, so server pages do not send every translation */
export const getReportLabels = (t: TranslationKeys): ReportLabels => ({
  reportIssue: t.reportIssue,
  reportIssueTitle: t.reportIssueTitle,
  reportMessageLabel: t.reportMessageLabel,
  reportContactLabel: t.reportContactLabel,
  reportDetailsLabel: t.reportDetailsLabel,
  reportSend: t.reportSend,
  reportSent: t.reportSent,
  reportFailed: t.reportFailed,
  cancel: t.cancel,
  close: t.close,
});
