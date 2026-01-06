// News API Service using GNews API
// Documentation: https://gnews.io/docs/v4

const API_KEY = import.meta.env.VITE_GNEWS_API_KEY || '';
const BASE_URL = 'https://gnews.io/api/v4';

if (!API_KEY) {
  console.warn('GNews API key not found. Please set VITE_GNEWS_API_KEY in your .env file.');
}

interface GNewsResponse {
  articles: Array<{
    title: string;
    description: string;
    content: string;
    url: string;
    image: string | null;
    publishedAt: string;
    source: {
      name: string;
      url: string;
    };
  }>;
}

export interface NewsArticle {
  id: string;
  title: string;
  source: string;
  publishedAt: string;
  description: string;
  content: string;
  url: string;
  imageUrl?: string;
  sourceUrl: string;
}

export const fetchNews = async (): Promise<NewsArticle[]> => {
  try {
    // In a production app, you'd want to use a backend service to make this request
    // to keep your API key secure. For demo purposes, we're making the request directly.
    const response = await fetch(
      `${BASE_URL}/top-headlines?category=general&q=agriculture OR farming&lang=en&max=10&apikey=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data: GNewsResponse = await response.json();

    if (!data.articles || !Array.isArray(data.articles)) {
      throw new Error('Invalid API response format');
    }

    return data.articles.map((article, index) => ({
      id: `news-${Date.now()}-${index}`,
      title: article.title,
      source: article.source?.name || 'Unknown Source',
      publishedAt: article.publishedAt,
      description: article.description || 'No description available.',
      content: article.content || article.description || '',
      url: article.url,
      imageUrl: article.image || undefined,
      sourceUrl: article.source?.url || article.url
    }));
  } catch (error) {
    console.error('Error fetching news:', error);
    throw new Error('Failed to fetch news. Please try again later.');
  }
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};
