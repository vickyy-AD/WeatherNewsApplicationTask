import axios from 'axios';
import Config from 'react-native-config';
import {NewsArticle} from '../types';

const NEWS_BASE = 'https://newsapi.org/v2';

export async function fetchTopHeadlines(categories: string[]): Promise<NewsArticle[]> {
  const apiKey ="39a23f72951e4956937db69a3cc4f216";
  if (!apiKey) {
    throw new Error('Missing NEWS_API_KEY');
  }

  // If no categories selected, use general
  if (categories.length === 0) {
    categories = ['general'];
  }

  // Fetch articles for each category and combine them
  const allArticles: NewsArticle[] = [];
  
  for (const category of categories) {
    try {
      const resp = await axios.get(`${NEWS_BASE}/top-headlines`, {
        params: {country: 'us', category, apiKey},
      });

      const articles: NewsArticle[] = (resp.data.articles as any[]).map((a, idx) => ({
        id: `${a.source?.id ?? 'src'}-${category}-${idx}-${a.publishedAt ?? Date.now()}`,
        title: a.title ?? 'Untitled',
        description: a.description ?? '',
        url: a.url,
        source: a.source?.name,
      }));

      allArticles.push(...articles);
    } catch (error) {
      console.log(`Failed to fetch ${category} news:`, error);
    }
  }

  // Remove duplicates based on title and return
  const uniqueArticles = allArticles.filter((article, index, self) => 
    index === self.findIndex(a => a.title === article.title)
  );

  return uniqueArticles;
}



