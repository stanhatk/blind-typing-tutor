"use client";

import { useMemo, useRef } from "react";
import { type Language } from "../utils/Generator";
import type { Complexity } from "../utils/complexity";
import { getPracticeTextDirection } from "../utils/textDirection";
import type { KeyboardLayoutId } from "../types/keyboard";
import { getLayout } from "../config/layouts";
import { Keyboard } from "./Keyboard";
import { Stats } from "./Stats";
import { DailyGoal } from "./game/DailyGoal";
import { useTypingEngine } from "../hooks/useTypingEngine";
import { TypingDisplay } from "./game/TypingDisplay";
import { GameControls } from "./game/GameControls";
import { BottomControls } from "./game/BottomControls";
import { CustomSetup } from "./game/CustomSetup";
import type { LanguageCode } from "../types/keyboard";
import type { TranslationKeys } from "../translations";
import { getWordmemoLink } from "../config/wordmemoLink";
import { getEnglishLessonsLink } from "../config/englishLessonsLink";
import { trackEnglishLessonsClick } from "../utils/analytics";

interface GameProps {
  mode: "practice" | "beginner" | "custom";
  setMode: (mode: "practice" | "beginner" | "custom") => void;
  layoutId: KeyboardLayoutId;
  setLayoutId: (layoutId: KeyboardLayoutId) => void;
  learningLanguage: LanguageCode;
  setLearningLanguage: (lang: LanguageCode) => void;
  learningContentType: "words" | "phrases" | "custom";
  setLearningContentType: (type: "words" | "phrases" | "custom") => void;
  language: Language;
  showKeyboard: boolean;
  showHands: boolean;
  showColors: boolean;
  correctionMode: boolean;
  complexity: Complexity;
  setComplexity: (complexity: Complexity) => void;
  soundEnabled: boolean;
  onToggleKeyboard: () => void;
  onToggleHands: () => void;
  onToggleColors: () => void;
  onToggleCorrection: () => void;
  onToggleSound: () => void;
  interfaceLanguage: LanguageCode;
  translations: TranslationKeys;
  availableLayouts: Array<{ id: KeyboardLayoutId; name: string; flag: string }>;
  learningLanguageOptions: Array<{
    code: LanguageCode;
    name: string;
    flag: string;
  }>;
}

export const Game: React.FC<GameProps> = ({
  mode,
  setMode,
  layoutId,
  setLayoutId,
  learningLanguage,
  setLearningLanguage,
  learningContentType,
  setLearningContentType,
  language,
  showKeyboard,
  showHands,
  showColors,
  correctionMode,
  complexity,
  setComplexity,
  soundEnabled,
  onToggleKeyboard,
  onToggleHands,
  onToggleColors,
  onToggleCorrection,
  onToggleSound,
  interfaceLanguage,
  translations: gameTranslations,
  availableLayouts,
  learningLanguageOptions,
}) => {
  const wordmemoLink = getWordmemoLink(interfaceLanguage);
  const englishLessonsLink = getEnglishLessonsLink(interfaceLanguage, learningLanguage);
  const {
    text,
    hints,
    input,
    inputRef,
    wpm,
    accuracy,
    errors,
    progress,
    lastPressedKey,
    upcomingText,
    pendingText,
    deadKeyPending,
    practiceLayoutId,
    inputValue,
    customText,
    setCustomText,
    isCustomSetup,
    handleInput,
    handleKeyDown,
    handleCompositionStart,
    handleCompositionEnd,
    handleCustomSubmit,
  } = useTypingEngine({ mode, language, correctionMode, layoutId, complexity });

  const currentLayout = useMemo(() => getLayout(layoutId), [layoutId]);
  const shouldShowHints = currentLayout.language !== learningLanguage;

  // After using a trainer control with the mouse, typing continues right away.
  // Keyboard users keep their place, so they can move between controls.
  const usedPointerRef = useRef(false);
  const focusInput = () => inputRef.current?.focus({ preventScroll: true });

  if (isCustomSetup) {
    return (
      <CustomSetup
        customText={customText}
        setCustomText={setCustomText}
        handleCustomSubmit={handleCustomSubmit}
        onCancel={() => setMode("practice")}
        translations={gameTranslations}
      />
    );
  }

  return (
    <div
      className={`flex flex-col items-center bg-transparent p-4 ${!showKeyboard ? "pb-24" : ""
        }`}
      onPointerDown={() => {
        usedPointerRef.current = true;
      }}
      onKeyDown={() => {
        usedPointerRef.current = false;
      }}
      onClick={(e) => {
        const target = e.target as HTMLElement;
        // Selecting text or opening a list or link needs its own focus
        if (e.detail > 0 && !target.closest("select, a") && !window.getSelection()?.toString()) focusInput();
      }}
      onChange={(e) => {
        if (usedPointerRef.current && e.target instanceof HTMLSelectElement) focusInput();
      }}
    >
      <Stats
        wpm={wpm}
        accuracy={accuracy}
        errors={errors}
        translations={gameTranslations}
      />

      <DailyGoal progress={progress} translations={gameTranslations} />

      <GameControls
        mode={mode}
        setMode={setMode}
        learningContentType={learningContentType}
        setLearningContentType={setLearningContentType}
        learningLanguage={learningLanguage}
        setLearningLanguage={setLearningLanguage}
        learningLanguageOptions={learningLanguageOptions}
        complexity={complexity}
        setComplexity={setComplexity}
        translations={gameTranslations}
      />

      <TypingDisplay
        text={text}
        hints={hints}
        input={input}
        inputValue={inputValue}
        handleInput={handleInput}
        handleKeyDown={handleKeyDown}
        handleCompositionStart={handleCompositionStart}
        handleCompositionEnd={handleCompositionEnd}
        inputRef={inputRef}
        language={language}
        dir={getPracticeTextDirection(language)}
        ariaLabel={gameTranslations.typingInputLabel}
      />

      <BottomControls
        showKeyboard={showKeyboard}
        onToggleKeyboard={onToggleKeyboard}
        showHands={showHands}
        onToggleHands={onToggleHands}
        showColors={showColors}
        onToggleColors={onToggleColors}
        correctionMode={correctionMode}
        onToggleCorrection={onToggleCorrection}
        soundEnabled={soundEnabled}
        onToggleSound={onToggleSound}
        layoutId={layoutId}
        setLayoutId={setLayoutId}
        availableLayouts={availableLayouts}
        translations={gameTranslations}
      />

      {showKeyboard && (
        <>
          <Keyboard
            upcomingText={upcomingText}
            pendingText={pendingText}
            layoutId={layoutId}
            showHands={showHands}
            showColors={showColors}
            showEnglishHints={shouldShowHints}
            lastPressedKey={lastPressedKey}
            deadKeyPending={deadKeyPending}
            practiceLanguage={language}
            practiceLayoutId={practiceLayoutId}
          />
          <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-6">
            <a
              data-testid="wordmemo-link"
              href={wordmemoLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg cursor-pointer transition-colors group"
            >
              <img
                src="/wordmemo-logo.svg"
                alt=""
                className="h-5 w-5 transition-transform group-hover:scale-105"
                width="20"
                height="20"
              />
              <span className="font-medium text-sm text-gray-700 dark:text-gray-300">
                {wordmemoLink.label}
              </span>
            </a>
            {englishLessonsLink && (
              <a
                data-testid="english-lessons-link"
                href={englishLessonsLink.href}
                target="_blank"
                rel="nofollow noopener"
                onClick={() => trackEnglishLessonsClick(interfaceLanguage)}
                className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg cursor-pointer transition-colors group"
              >
                <img
                  src="/a2z-logo.svg"
                  alt=""
                  className="h-7 w-7 transition-transform group-hover:scale-105"
                  width="28"
                  height="28"
                />
                <span className="flex flex-col text-start">
                  <span className="font-medium text-sm text-gray-700 dark:text-gray-300">
                    {englishLessonsLink.title}
                  </span>
                  <span className="text-xs text-gray-600 dark:text-gray-400">{englishLessonsLink.note}</span>
                </span>
              </a>
            )}
          </div>
        </>
      )}
    </div>
  );
};
