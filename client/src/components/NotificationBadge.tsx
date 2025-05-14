import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface NotificationBadgeProps {
  className?: string;
}

export default function NotificationBadge({ className }: NotificationBadgeProps) {
  const { data } = useQuery<{count: number}>({
    queryKey: ['/api/admin/contact/count'],
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  const count = data?.count || 0;

  if (count === 0) {
    return null;
  }

  return (
    <Badge 
      variant="destructive" 
      className={cn("text-xs px-2 py-1 rounded-full", className)}
    >
      {count}
    </Badge>
  );
}