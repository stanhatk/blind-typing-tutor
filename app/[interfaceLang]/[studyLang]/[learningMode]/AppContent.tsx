"use client";

import { useEffect } from "react";
import { Game } from "@/components/Game";
import { getAllLayouts } from "@/config/layouts";
import { translations } from "@/translations";
import { useAppSettings } from "@/hooks/useAppSettings";
import { buildUrlPath } from "@/utils/url";
import { getReportLabels } from "@/utils/reportLabels";
import { useIsMobile } from "@/hooks/useIsMobile";
import { Header } from "@/components/layout/Header";
import { MobileNotice } from "@/components/layout/MobileNotice";
import { initGA, trackPageView } from "@/utils/analytics";
import {
  POPULAR_LAYOUT_IDS,
  LEARNING_LANGUAGE_OPTIONS,
  INTERFACE_LANGUAGE_OPTIONS,
} from "@/config/constants";

interface AppContentProps {
  params: {
    interfaceLang: string;
    studyLang: string;
    learningMode: string;
  };
}

export function AppContent({ params }: AppContentProps) {
  const settings = useAppSettings(params);
  const t = translations[settings.interfaceLanguage];

  // Initialize GA
  useEffect(() => {
    initGA();
  }, []);

  // Track a page view when the interface language, practice language or
  // mode changes (built from settings: the URL updates after this render)
  const pagePath = buildUrlPath(settings.interfaceLanguage, settings.learningContentType, settings.learningLanguage);
  useEffect(() => {
    trackPageView(pagePath, `${t.title} - ${settings.mode}`);
  }, [pagePath, settings.mode, t.title]);

  // Layout filtering and sorting
  const allLayouts = getAllLayouts();
  const availableLayouts = allLayouts
    .filter(
      (layout) =>
        POPULAR_LAYOUT_IDS.includes(layout.id) ||
        layout.id === settings.layoutId
    )
    .sort((a, b) => {
      const aIndex = POPULAR_LAYOUT_IDS.indexOf(a.id);
      const bIndex = POPULAR_LAYOUT_IDS.indexOf(b.id);
      if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
      if (aIndex !== -1) return -1;
      if (bIndex !== -1) return 1;
      return 0;
    });

  // Touch-only devices get a notice above the trainer, not instead of it
  const isMobile = useIsMobile();

  return (
    <div
      data-testid="app-root"
      className="min-h-screen flex flex-col transition-colors duration-300 bg-gray-50 dark:bg-gray-900"
    >
      <Header
        title={t.title}
        reportLabels={getReportLabels(t)}
        support={t.support}
        supportTitle={t.supportTitle}
        interfaceLanguageLabel={t.interfaceLanguage}
        lightMode={t.lightMode}
        darkMode={t.darkMode}
        interfaceLanguage={settings.interfaceLanguage}
        setInterfaceLanguage={settings.setInterfaceLanguage}
        interfaceLanguageOptions={INTERFACE_LANGUAGE_OPTIONS}
        isDarkMode={settings.darkMode}
        setDarkMode={settings.setDarkMode}
        studyLang={params.studyLang}
        learningMode={params.learningMode as "words" | "phrases" | "custom"}
      />

      <main className="grow pt-20">
        {isMobile && (
          <MobileNotice
            desktopRequired={t.mobileDesktopRequired}
            description={t.mobileDescription}
            closeLabel={t.close}
          />
        )}
        <Game
          mode={settings.mode}
          setMode={settings.setMode}
          layoutId={settings.layoutId}
          setLayoutId={settings.setLayoutId}
          learningLanguage={settings.learningLanguage}
          setLearningLanguage={settings.setLearningLanguage}
          learningContentType={settings.learningContentType}
          setLearningContentType={settings.setLearningContentType}
          language={settings.learningLanguage}
          showKeyboard={settings.showKeyboard}
          showHands={settings.showHands}
          showColors={settings.showColors}
          correctionMode={settings.correctionMode}
          complexity={settings.complexity}
          setComplexity={settings.setComplexity}
          soundEnabled={settings.soundEnabled}
          onToggleKeyboard={() => settings.setShowKeyboard((v) => !v)}
          onToggleHands={() => settings.setShowHands((v) => !v)}
          onToggleColors={() => settings.setShowColors((v) => !v)}
          onToggleCorrection={() => settings.setCorrectionMode((v) => !v)}
          onToggleSound={() => settings.setSoundEnabled((v) => !v)}
          interfaceLanguage={settings.interfaceLanguage}
          translations={t}
          availableLayouts={availableLayouts}
          learningLanguageOptions={LEARNING_LANGUAGE_OPTIONS}
        />
      </main>
    </div>
  );
}
