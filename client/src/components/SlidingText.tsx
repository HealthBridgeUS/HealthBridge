import { useState, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";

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
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  const nextText = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % partnershipTexts.length);
  }, []);

  useEffect(() => {
    const currentText = partnershipTexts[currentIndex];
    let charIndex = 0;
    let typeInterval: NodeJS.Timeout;
    let clearTimer: NodeJS.Timeout;
    let nextTimer: NodeJS.Timeout;
    
    // Clear previous text with sliding out effect
    setIsTyping(false);
    
    clearTimer = setTimeout(() => {
      setDisplayText("");
      setIsTyping(true);
      
      // Type in new text letter by letter
      typeInterval = setInterval(() => {
        if (charIndex < currentText.length) {
          setDisplayText(currentText.slice(0, charIndex + 1));
          charIndex++;
        } else {
          clearInterval(typeInterval);
          
          // Wait before starting next text
          nextTimer = setTimeout(() => {
            nextText();
          }, 2500);
        }
      }, 80); // Letter-by-letter speed
    }, 300);

    return () => {
      if (clearTimer) clearTimeout(clearTimer);
      if (typeInterval) clearInterval(typeInterval);
      if (nextTimer) clearTimeout(nextTimer);
    };
  }, [currentIndex]);

  return (
    <div className="relative h-8 overflow-hidden">
      <p 
        className={`text-xl text-muted-foreground font-medium text-center transition-all duration-300 ease-out ${
          isTyping 
            ? 'transform translate-x-0 opacity-100' 
            : 'transform translate-x-4 opacity-0'
        }`}
        style={{
          background: 'linear-gradient(90deg, #374151 0%, #6B7280 50%, #374151 100%)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          filter: 'drop-shadow(0 1px 2px rgba(0, 0, 0, 0.1))'
        }}
      >
        {displayText}
        <span 
          className="animate-pulse"
          style={{
            borderRight: '2px solid #6B7280',
            marginLeft: '1px'
          }}
        />
      </p>
    </div>
  );
}