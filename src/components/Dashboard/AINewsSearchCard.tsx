import { getNews } from "@/apis/news";
import { useEffect, useState } from "react";
import type { News } from "@/types/news";
import { cn } from "@/lib/utils";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";
import { Spinner } from "@/components/ui/spinner";
import { Newspaper } from "lucide-react";
function ShimmerCard() {
  return (
    <div className="grid flex-1 min-h-0 w-full place-items-center">
      <Marker role="status">
        <MarkerIcon>
          <Spinner />
        </MarkerIcon>
        <MarkerContent className="shimmer">Loading...</MarkerContent>
      </Marker>
    </div>
  );
}

export default function AINewsSearchCard({
  className,
}: {
  className?: string;
}) {
  const [news, setNews] = useState<News[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadNews = async () => {
      try {
        const res = await getNews();
        if (!cancelled) {
          setNews(res.data);
        }
      } catch {
        if (!cancelled) {
          setError("Unable to load the news. Please try again later.");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    loadNews();
    return () => {
      cancelled = true;
    };
  }, []);

  if (isLoading) {
    return (
      <div className="flex flex-col bg-white/25 h-full backdrop-blur-sm border border-white/30 shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold text-primary">AI Search News</h2>
        <ShimmerCard />
        <span className="text-sm text-zinc-600">
          Your latest news is on its way...
        </span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white/25 backdrop-blur-sm border border-white/30 shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold text-primary">AI Search News</h2>
        <p className="text-6xl pt-4">Error: {error}</p>
        <span className="text-sm text-zinc-600">
          Unable to load the news. Please try again later.
        </span>
      </div>
    );
  }
  return (
    <div
      className={cn(
        "bg-white/50 backdrop-blur-md border border-white/30 shadow-2xl p-10 rounded-md",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <h2 className="text-primary text-xl font-bold pb-2">
          Floral Industry News
        </h2>
        <Newspaper className="text-primary self-start stroke-1" />
      </div>
      <p className="text-sm text-zinc-800 pb-4">
        AI-powered news search via Tavily.
      </p>
      {news.length > 0 ? (
        news.map((news) => (
          <div key={news.id} className="mb-4">
            <h2 className="text-lg font-bold text-zinc-800 truncate">
              {news.title}
            </h2>
            <p className="text-sm text-zinc-800 pb-2">
              {new Date(news.published_date).toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <p className="text-sm text-zinc-800 line-clamp-3">{news.content}</p>
            <a
              href={news.url}
              target="_blank"
              className="text-sm text-primary underline"
              rel="noopener noreferrer"
            >
              Read more
            </a>
          </div>
        ))
      ) : (
        <p className="text-sm text-zinc-600">No recentnews found.</p>
      )}
    </div>
  );
}
