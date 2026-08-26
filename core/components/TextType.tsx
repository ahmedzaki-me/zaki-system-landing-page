"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ElementType,
  type ComponentPropsWithoutRef,
} from "react";
import { gsap } from "gsap";
import "./TextType.css";

type VariableSpeed = {
  min: number;
  max: number;
};

type TextTypeProps<T extends ElementType = "div"> = {
  text: string | string[];
  prefix?: string;
  suffix?: string;

  as?: T;
  typingSpeed?: number;
  initialDelay?: number;
  pauseDuration?: number;
  deletingSpeed?: number;
  loop?: boolean;
  className?: string;
  showCursor?: boolean;
  hideCursorWhileTyping?: boolean;
  cursorCharacter?: string;
  cursorClassName?: string;
  cursorBlinkDuration?: number;
  textColors?: string[];
  variableSpeed?: VariableSpeed;
  onSentenceComplete?: (text: string, index: number) => void;
  startOnVisible?: boolean;
  reverseMode?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export default function TextType<T extends ElementType = "div">({
  text,
  prefix = "",
  suffix = "",
  as,
  typingSpeed = 50,
  initialDelay = 0,
  pauseDuration = 2000,
  deletingSpeed = 30,
  loop = true,
  className = "",
  showCursor = true,
  hideCursorWhileTyping = false,
  cursorCharacter = "|",
  cursorClassName = "",
  cursorBlinkDuration = 0.5,
  textColors = [],
  variableSpeed,
  onSentenceComplete,
  startOnVisible = false,
  reverseMode = false,
  ...props
}: TextTypeProps<T>) {
  const Component = (as ?? "div") as ElementType;

  const [displayedText, setDisplayedText] = useState("");
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(!startOnVisible);

  const cursorRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLElement>(null);

  const textArray = useMemo(
    () => (Array.isArray(text) ? text : [text]),
    [text],
  );

  const getRandomSpeed = useCallback(() => {
    if (!variableSpeed) return typingSpeed;

    const { min, max } = variableSpeed;

    return Math.random() * (max - min) + min;
  }, [variableSpeed, typingSpeed]);

  const currentText = textArray[currentTextIndex] ?? "";

  const getCurrentTextColor = () => {
    if (textColors.length === 0) return "inherit";

    return textColors[currentTextIndex % textColors.length];
  };

  // Start animation when component enters viewport
  useEffect(() => {
    if (!startOnVisible || !containerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 },
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, [startOnVisible]);

  // Cursor blink
  useEffect(() => {
    if (!showCursor || !cursorRef.current) return;

    const cursor = cursorRef.current;

    gsap.killTweensOf(cursor);

    gsap.set(cursor, { opacity: 1 });

    const animation = gsap.to(cursor, {
      opacity: 0,
      duration: cursorBlinkDuration,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
    });

    return () => {
      animation.kill();
    };
  }, [showCursor, cursorBlinkDuration]);

  // Typing animation
  useEffect(() => {
    if (!isVisible || !currentText) return;

    let timeout: ReturnType<typeof setTimeout>;

    const processedText = reverseMode
      ? currentText.split("").reverse().join("")
      : currentText;

    if (isDeleting) {
      if (displayedText === "") {
        setIsDeleting(false);

        if (!loop && currentTextIndex === textArray.length - 1) {
          return;
        }

        onSentenceComplete?.(currentText, currentTextIndex);

        setCurrentTextIndex((prev) => (prev + 1) % textArray.length);

        setCurrentCharIndex(0);
      } else {
        timeout = setTimeout(() => {
          setDisplayedText((prev) => prev.slice(0, -1));
        }, deletingSpeed);
      }
    } else {
      if (currentCharIndex < processedText.length) {
        timeout = setTimeout(
          () => {
            setDisplayedText((prev) => prev + processedText[currentCharIndex]);

            setCurrentCharIndex((prev) => prev + 1);
          },
          variableSpeed ? getRandomSpeed() : typingSpeed,
        );
      } else {
        if (!loop && currentTextIndex === textArray.length - 1) {
          return;
        }

        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, pauseDuration);
      }
    }

    return () => clearTimeout(timeout);
  }, [
    currentCharIndex,
    currentTextIndex,
    currentText,
    displayedText,
    deletingSpeed,
    getRandomSpeed,
    isDeleting,
    isVisible,
    loop,
    onSentenceComplete,
    pauseDuration,
    textArray.length,
    typingSpeed,
    variableSpeed,
    reverseMode,
  ]);

  const shouldHideCursor =
    hideCursorWhileTyping &&
    (currentCharIndex < currentText.length || isDeleting);

  return (
    <Component
      ref={containerRef}
      className={`text-type ${className}`}
      {...props}
    >
      {prefix && <span className="text-type__prefix">{prefix}</span>}

      <span
        className="text-type__content"
        style={{ color: getCurrentTextColor() }}
      >
        {displayedText}
      </span>

      {suffix && <span className="text-type__suffix">{suffix}</span>}
      
      {showCursor && (
        <span
          ref={cursorRef}
          className={`text-type__cursor ${cursorClassName} ${
            shouldHideCursor ? "text-type__cursor--hidden" : ""
          }`}
        >
          {cursorCharacter}
        </span>
      )}
    </Component>
  );
}
