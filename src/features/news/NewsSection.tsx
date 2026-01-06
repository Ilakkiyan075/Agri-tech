import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Newspaper, AlertCircle, Loader2, RefreshCw } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { fetchNews, formatDate, type NewsArticle } from "@/lib/api/newsService";

export function NewsSection() {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadNews = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchNews();
      setNews(data);
    } catch (err) {
      console.error('Failed to load news:', err);
      setError('Failed to load news. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNews();
  }, []);

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          {error}
          <Button 
            variant="outline" 
            size="sm" 
            className="mt-2"
            onClick={loadNews}
            disabled={loading}
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Retry'}
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Newspaper className="h-5 w-5 text-green-600" />
            <CardTitle>Latest in Agri-Tech</CardTitle>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={loadNews} 
            disabled={loading}
            className="h-8 w-8 p-0" 
            title="Refresh news"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        {loading ? (
          <div className="h-full flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : news.length === 0 ? (
          <div className="h-full flex items-center justify-center text-muted-foreground">
            No news available
          </div>
        ) : (
          <ScrollArea className="h-[300px] pr-4">
            <div className="space-y-4">
              {news.map((item) => (
                <div key={item.id} className="border-b pb-4 last:border-b-0 last:pb-0">
                  <div className="text-sm text-muted-foreground flex items-center gap-2">
                    <span>{item.source}</span>
                    <span className="w-1 h-1 bg-muted-foreground rounded-full"></span>
                    <span>{formatDate(item.publishedAt)}</span>
                  </div>
                  <h4 className="font-medium text-sm mt-1 line-clamp-2">{item.title}</h4>
                  {item.description && (
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {item.description}
                    </p>
                  )}
                  <a 
                    href={item.url} 
                    className="text-sm text-green-600 hover:underline inline-flex items-center gap-1 mt-1"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read more
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="12" 
                      height="12" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                      className="ml-0.5"
                    >
                      <path d="M7 7h10v10M7 17 17 7"/>
                    </svg>
                  </a>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
