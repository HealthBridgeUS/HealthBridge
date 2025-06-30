import { useQuery } from "@tanstack/react-query";
import { useEffect, useCallback } from "react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { SiteMetric } from "@shared/schema";
import { useTranslation } from "react-i18next";

export default function VisitCounter() {
  const { t } = useTranslation();
  
  const { data: metricData, isLoading, error } = useQuery<SiteMetric>({
    queryKey: ['/api/metrics/total_visits'],
    retry: 1,
  });

  const logPageView = useCallback(() => {
    // Page visit is counted by the server middleware automatically
    // This component is just for displaying the count
  }, []);

  useEffect(() => {
    logPageView();
  }, [logPageView]);

  if (isLoading) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-gray-800">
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
    <div className="flex items-center gap-1">
      <span className="font-bold text-gray-900">
        {metricData.metricValue.toLocaleString()}
      </span>
      <span className="font-bold text-gray-900">visitors</span>
    </div>
  );
}