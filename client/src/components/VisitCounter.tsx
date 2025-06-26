import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { SiteMetric } from "@shared/schema";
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

export default function VisitCounter() {
  const { data: metricData, isLoading, error } = useQuery<SiteMetric>({
    queryKey: ['/api/metrics/total_visits'],
    retry: 1,
  });

  useEffect(() => {
    // Page visit is counted by the server middleware automatically
    // This component is just for displaying the count
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-gray-600">
          {t('Visitors')}:
        </span>
        <Skeleton className="h-6 w-16" />
      </div>
    );
  }

  if (error || !metricData) {
    // Don't show anything if there's an error
    return null;
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium text-gray-700">
        {t('Visitors')}:
      </span>
      <Badge variant="secondary" className="px-2.5 py-0.5 text-sm bg-white/80 text-gray-800 border border-gray-200">
        {metricData.metricValue.toLocaleString()}
      </Badge>
    </div>
  );
}