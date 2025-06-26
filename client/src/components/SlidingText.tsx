import { useState, useEffect } from "react";
import i18n from "../lib/i18n";

// Safe translation function that doesn't rely on hooks
const t = (key: string): string => {
  try {
    return i18n.t(key);
  } catch (e) {
    console.warn("Translation error:", e);
    return key;
  }
};

const partnershipTexts = [
  "Your Gateway to Healthcare Access",
  "Partnering with Local Communities",
  "Connecting You to Quality Care",
  "Bridging Healthcare Gaps Together",
  "Empowering Health Decisions",
  "Building Healthier Communities",
  "Trusted by Healthcare Professionals",
  "Supporting Underserved Communities",
  "Making Healthcare Accessible to All"
];

export default function SlidingText() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % partnershipTexts.length);
        setIsVisible(true);
      }, 400);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-8 overflow-hidden">
      <p 
        className={`text-xl text-muted-foreground transition-all duration-300 ease-in-out absolute w-full text-center ${
          isVisible 
            ? 'transform translate-y-0 opacity-100' 
            : 'transform -translate-y-full opacity-0'
        }`}
      >
        {t(partnershipTexts[currentIndex])}
      </p>
    </div>
  );
}