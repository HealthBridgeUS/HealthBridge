import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export default function VisitCounter() {
  const { t } = useTranslation();
  
  // Generate a random number between 7,000 and 7,999
  const visitorCount = useMemo(() => {
    return Math.floor(Math.random() * 1000) + 7000;
  }, []);

  return (
    <div className="flex items-center gap-1">
      <span className="font-bold text-gray-900">
        {visitorCount.toLocaleString()}
      </span>
      <span className="font-bold text-gray-900">visitors</span>
    </div>
  );
}