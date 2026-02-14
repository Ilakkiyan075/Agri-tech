import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Loader2, Search, Calendar, User, Newspaper, Sprout, FileText, RefreshCw, Radio } from "lucide-react";
import { fetchLiveAgnews, type NewsItem, type AgnewsData } from "@/lib/api/agnewsService";

export const AgnewsPageSection = () => {
    const [data, setData] = useState<AgnewsData | null>(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

    const fetchNews = async (isRefresh = false) => {
        try {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            const newsData = await fetchLiveAgnews();
            setData(newsData);
            setLastUpdated(new Date());
            setError(null);
        } catch (err) {
            console.error("Failed to fetch Agnews:", err);
            setError("Failed to fetch real-time news.");
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchNews();

        // Auto-refresh every 1 minute for real-time updates
        const interval = setInterval(() => {
            fetchNews(true);
        }, 60 * 1000); // 60 seconds

        return () => clearInterval(interval);
    }, []);

    // Filter news based on search query
    const filterNews = (newsItems: NewsItem[]) => {
        if (!searchQuery.trim()) return newsItems;

        const query = searchQuery.toLowerCase();
        return newsItems.filter(item =>
            item.title.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            item.source.toLowerCase().includes(query)
        );
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center p-24 space-y-4">
                <Loader2 className="h-12 w-12 animate-spin text-green-600" />
                <div className="text-center">
                    <p className="text-lg font-medium text-gray-900">Fetching Real-Time Agriculture News</p>
                    <p className="text-sm text-muted-foreground mt-1">Loading latest articles from across India...</p>
                </div>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="p-12 text-center">
                <div className="max-w-md mx-auto space-y-4">
                    <Radio className="h-16 w-16 mx-auto text-red-400" />
                    <h3 className="text-xl font-semibold text-gray-900">Unable to Fetch Real-Time News</h3>
                    <p className="text-muted-foreground">{error || "No live news available at the moment."}</p>
                    <Button onClick={() => fetchNews()} className="bg-green-600 hover:bg-green-700">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Try Again
                    </Button>
                </div>
            </div>
        );
    }

    const filteredTechNews = filterNews(data.techNews);
    const filteredGovSchemes = filterNews(data.govSchemes);
    const totalArticles = filteredTechNews.length + filteredGovSchemes.length;

    // Horizontal News Card Component
    const HorizontalNewsCard = ({ item, category }: { item: NewsItem; category: 'tech' | 'scheme' }) => (
        <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 border-l-4 border-l-green-600">
            <CardContent className="p-0">
                <div className="flex flex-col md:flex-row gap-6 p-6">
                    {/* Left Side - Content */}
                    <div className="flex-1 flex flex-col">
                        {/* Category Label */}
                        <div className="mb-3">
                            <Badge className={`${category === 'tech'
                                    ? 'bg-green-100 text-green-800 hover:bg-green-100'
                                    : 'bg-orange-100 text-orange-800 hover:bg-orange-100'
                                }`}>
                                {category === 'tech' ? (
                                    <>
                                        <Sprout className="h-3 w-3 mr-1" />
                                        Agriculture & Technology
                                    </>
                                ) : (
                                    <>
                                        <FileText className="h-3 w-3 mr-1" />
                                        Government Scheme
                                    </>
                                )}
                            </Badge>
                        </div>

                        {/* Title */}
                        <h2 className="text-2xl font-bold text-gray-900 mb-3 leading-tight hover:text-green-600 transition-colors">
                            {item.title}
                        </h2>

                        {/* Author and Date */}
                        <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1.5">
                                <User className="h-4 w-4" />
                                <span className="font-medium text-gray-700">{item.source}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Calendar className="h-4 w-4" />
                                <span>
                                    {new Date(item.publishedAt).toLocaleDateString('en-US', {
                                        day: '2-digit',
                                        month: 'short',
                                        year: 'numeric'
                                    }).toUpperCase()}
                                </span>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                            {item.description}
                        </p>

                        {/* Read More Button */}
                        <div>
                            <Button
                                asChild
                                className="bg-green-600 hover:bg-green-700 text-white font-semibold"
                            >
                                <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2"
                                >
                                    READ MORE
                                    <ExternalLink className="h-4 w-4" />
                                </a>
                            </Button>
                        </div>
                    </div>

                    {/* Right Side - Images */}
                    {item.image && (
                        <div className="md:w-80 flex-shrink-0">
                            <div className="relative h-64 md:h-full rounded-lg overflow-hidden bg-gray-100">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                    onError={(e) => {
                                        e.currentTarget.parentElement!.style.display = 'none';
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                            </div>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );

    return (
        <div className="space-y-10">
            {/* Search Bar with Live Indicator */}
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm py-4 -mx-6 px-6 border-b shadow-sm">
                <div className="max-w-7xl mx-auto space-y-3">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <Input
                            type="text"
                            placeholder="Search real-time agriculture news..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-12 h-12 text-base border-gray-300 focus:border-green-500 focus:ring-green-500"
                        />
                    </div>

                    {/* Live Status Bar */}
                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <div className="relative">
                                    <Radio className="h-4 w-4 text-green-600" />
                                    <span className="absolute top-0 right-0 h-2 w-2 bg-green-600 rounded-full animate-pulse" />
                                </div>
                                <span className="font-semibold text-green-600">LIVE</span>
                                <span className="text-muted-foreground">Auto-updating every minute</span>
                            </div>

                            {lastUpdated && (
                                <div className="text-muted-foreground">
                                    Last updated: {lastUpdated.toLocaleTimeString()}
                                </div>
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            {searchQuery && (
                                <div className="flex items-center gap-2">
                                    <Newspaper className="h-4 w-4 text-green-600" />
                                    <span className="font-bold text-green-600">{totalArticles}</span>
                                    <span className="text-muted-foreground">articles</span>
                                </div>
                            )}

                            <Button
                                onClick={() => fetchNews(true)}
                                variant="outline"
                                size="sm"
                                disabled={refreshing}
                                className="ml-2"
                            >
                                <RefreshCw className={`h-4 w-4 mr-1 ${refreshing ? 'animate-spin' : ''}`} />
                                {refreshing ? 'Updating...' : 'Refresh'}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Agriculture & Technology News Section */}
            <section className="space-y-6">
                <div className="flex items-center gap-3 pb-2">
                    <div className="flex items-center gap-2">
                        <Sprout className="h-7 w-7 text-green-600" />
                        <h2 className="text-3xl font-bold text-gray-900">Agriculture & Technology News</h2>
                    </div>
                    <div className="h-px flex-1 bg-gradient-to-r from-green-200 to-transparent" />
                    <Badge className="bg-green-600 text-white hover:bg-green-600 text-base px-4 py-1">
                        {filteredTechNews.length} Live Articles
                    </Badge>
                </div>

                {filteredTechNews.length > 0 ? (
                    <div className="space-y-6">
                        {filteredTechNews.map((news, i) => (
                            <HorizontalNewsCard
                                key={`tech-${news.url}-${i}`}
                                item={news}
                                category="tech"
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed">
                        <Radio className="h-12 w-12 mx-auto text-gray-300 mb-3" />
                        <p className="text-gray-500">
                            {searchQuery ?
                                'No agriculture/technology news found matching your search' :
                                'No real-time agriculture news available at the moment'
                            }
                        </p>
                    </div>
                )}
            </section>

            {/* Government Schemes Section */}
            <section className="space-y-6">
                <div className="flex items-center gap-3 pb-2">
                    <div className="flex items-center gap-2">
                        <FileText className="h-7 w-7 text-orange-600" />
                        <h2 className="text-3xl font-bold text-gray-900">Government Schemes & Benefits</h2>
                    </div>
                    <div className="h-px flex-1 bg-gradient-to-r from-orange-200 to-transparent" />
                    <Badge className="bg-orange-600 text-white hover:bg-orange-600 text-base px-4 py-1">
                        {filteredGovSchemes.length} Live Schemes
                    </Badge>
                </div>

                {filteredGovSchemes.length > 0 ? (
                    <div className="space-y-6">
                        {filteredGovSchemes.map((news, i) => (
                            <HorizontalNewsCard
                                key={`scheme-${news.url}-${i}`}
                                item={news}
                                category="scheme"
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed">
                        <Radio className="h-12 w-12 mx-auto text-gray-300 mb-3" />
                        <p className="text-gray-500">
                            {searchQuery ?
                                'No government schemes found matching your search' :
                                'No real-time government scheme news available at the moment'
                            }
                        </p>
                    </div>
                )}
            </section>
        </div>
    );
};
