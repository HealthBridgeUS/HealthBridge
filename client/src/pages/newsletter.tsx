import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, User } from "lucide-react";

interface NewsletterPost {
  id: number;
  title: string;
  content: string;
  summary: string;
  author: string;
  publishedAt: string;
  category: string;
  priority: string;
}

export default function Newsletter() {
  const { data: posts = [], isLoading } = useQuery<NewsletterPost[]>({
    queryKey: ['/api/newsletter'],
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Newsletter</h1>
        <p className="text-gray-600">
          Stay updated with the latest health news and updates
          {posts.length > 0 && (
            <span className="ml-2 text-sm text-blue-600 font-medium">
              ({posts.length} {posts.length === 1 ? 'post' : 'posts'} available)
            </span>
          )}
        </p>
      </div>

      <div className="space-y-6">
        {posts.length === 0 ? (
          <Card className="glass-card">
            <CardContent className="py-12 text-center">
              <p className="text-gray-500">No newsletter posts available yet.</p>
            </CardContent>
          </Card>
        ) : (
          posts.map((post) => (
            <Card key={post.id} className="glass-card hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">{post.title}</CardTitle>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <User size={16} />
                        {post.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <CalendarDays size={16} />
                        {new Date(post.publishedAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="secondary">{post.category}</Badge>
                    {post.priority === 'high' && (
                      <Badge variant="destructive">High Priority</Badge>
                    )}
                    {post.priority === 'urgent' && (
                      <Badge variant="destructive">Urgent</Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">{post.summary}</p>
                <div className="prose prose-sm max-w-none">
                  <div dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br>') }} />
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}