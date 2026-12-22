"use client";

import React, { useRef, useEffect } from "react";
import type { WordHint } from "../../utils/Generator";

interface TypingDisplayProps {
  text: string;
  hints?: WordHint[]; // Native words shown above their romanization (Japanese, Chinese)
  input: string;
  inputValue: string; // Raw input value, including an in-progress dead key/IME composition
  handleInput: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleKeyDown: (e: KeyboardEvent) => void;
  handleCompositionStart: () => void;
  handleCompositionEnd: (e: React.CompositionEvent<HTMLInputElement>) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
  language: string; // Practice language, for lang/dir of the text
  dir: "rtl" | "ltr";
  ariaLabel: string;
}

/**
 * Whether a key pressed outside the input should start typing: a character
 * key, while the trainer is on screen and no other control needs the key.
 */
function shouldCaptureKey(e: KeyboardEvent, display: HTMLElement | null): boolean {
  if (e.defaultPrevented || e.metaKey || (e.ctrlKey && !e.altKey)) return false;
  if (e.key.length !== 1 && e.key !== "Dead" && e.key !== "Process") return false;
  if (!display || document.querySelector("dialog[open]")) return false;

  const active = document.activeElement;
  if (active instanceof HTMLElement && active !== document.body) {
    if (active.isContentEditable) return false;
    if (active.matches("input, textarea, select, iframe")) return false;
    if (e.key === " ") return false; // Presses the focused button
  }
  const { top, bottom } = display.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight;
}

/**
 * Render each character, grouping the characters of hinted words in <ruby>
 * so the native word appears above its romanization.
 */
function renderWithHints(
  text: string,
  hints: WordHint[],
  renderChar: (char: string, index: number) => React.ReactNode
): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let index = 0;
  for (const hint of hints) {
    for (; index < hint.start; index++) nodes.push(renderChar(text[index], index));
    const chars: React.ReactNode[] = [];
    for (; index < hint.end; index++) chars.push(renderChar(text[index], index));
    // inline-block: lines break between annotated words, never inside one
    nodes.push(
      <span key={`hint-${hint.start}`} className="inline-block">
        <ruby className="[ruby-align:center]">
          {chars}
          <rt className="font-sans text-base tracking-normal text-gray-500 dark:text-gray-400 select-none">{hint.native}</rt>
        </ruby>
      </span>
    );
  }
  for (; index < text.length; index++) nodes.push(renderChar(text[index], index));
  return nodes;
}

export const TypingDisplay: React.FC<TypingDisplayProps> = ({
  text,
  hints = [],
  input,
  inputValue,
  handleInput,
  handleKeyDown,
  handleCompositionStart,
  handleCompositionEnd,
  inputRef,
  language,
  dir,
  ariaLabel,
}) => {
  const textDisplayRef = useRef<HTMLDivElement>(null);
  const currentCharRef = useRef<HTMLSpanElement>(null);

  // Auto-scroll to current typing position
  useEffect(() => {
    if (currentCharRef.current && textDisplayRef.current) {
      // Scroll the text box only: scrollIntoView would also move the page
      const box = textDisplayRef.current;
      const boxRect = box.getBoundingClientRect();
      const charRect = currentCharRef.current.getBoundingClientRect();
      box.scrollTo({
        behavior: "smooth",
        top: box.scrollTop + charRect.top - boxRect.top - (box.clientHeight - charRect.height) / 2,
      });
    }
  }, [input.length, text]);

  // Ready to type on load. The input is at the top of the page, so focusing
  // must never scroll to it.
  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, [inputRef]);

  // Typing works without clicking the text first. The key is handled here
  // because its keydown started outside the input; the browser then types the
  // character into the input that has just received focus.
  // Attached once: the keyboard highlight re-renders this component during the
  // same keydown, and a listener replaced at that moment would miss the key.
  const handleKeyDownRef = useRef(handleKeyDown);
  useEffect(() => {
    handleKeyDownRef.current = handleKeyDown;
  }, [handleKeyDown]);
  useEffect(() => {
    const captureKey = (e: KeyboardEvent) => {
      if (document.activeElement === inputRef.current) return;
      if (!shouldCaptureKey(e, textDisplayRef.current)) return;
      inputRef.current?.focus({ preventScroll: true });
      handleKeyDownRef.current(e);
    };
    window.addEventListener("keydown", captureKey);
    return () => window.removeEventListener("keydown", captureKey);
  }, [inputRef]);

  return (
    <div className="w-full max-w-4xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg shadow-xl p-8 mb-8 transition-colors">
      <div
        ref={textDisplayRef}
        data-testid="text-display"
        lang={language}
        dir={dir}
        // Monospace fonts and letter-spacing would pull apart the joined letters of
        // right-to-left scripts
        className={`mb-8 text-3xl ${dir === "rtl" ? "font-sans" : "font-mono"} text-gray-900 dark:text-white ${hints.length ? "leading-[2.4] max-h-44" : "leading-relaxed max-h-32"} wrap-break-words relative ${dir === "rtl" ? "tracking-normal" : "tracking-wide"} overflow-y-auto`}
      >
        {renderWithHints(text, hints, (char, index) => {
          let color = "text-gray-400 dark:text-gray-500";
          const isCurrentChar = index === input.length;

          if (index < input.length) {
            color =
              input[index] === char
                ? "text-green-600 dark:text-green-400"
                : "text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30";
          } else if (isCurrentChar) {
            color =
              "text-gray-900 dark:text-white border-b-2 border-blue-500 dark:border-blue-400";
          }
          return (
            <span
              key={index}
              ref={isCurrentChar ? currentCharRef : null}
              className={color}
            >
              {char}
            </span>
          );
        })}
      </div>

      <input
        data-testid="typing-input"
        aria-label={ariaLabel}
        ref={inputRef}
        type="text"
        value={inputValue}
        onChange={handleInput}
        onKeyDown={(e) => handleKeyDown(e.nativeEvent)}
        onCompositionStart={handleCompositionStart}
        onCompositionEnd={handleCompositionEnd}
        // Keep mobile keyboards from changing what was typed
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        // Hidden but not zero-width: Chrome drops text before a dead-key/IME
        // composition when the input has no content width
        className="absolute opacity-0 top-0 left-0 w-full h-px p-0 border-0 text-base pointer-events-none"
      />
    </div>
  );
};
