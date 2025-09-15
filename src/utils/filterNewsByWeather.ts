import {NewsArticle} from '../types';

// Naive keyword-based filtering based on temperature in Celsius
export function filterNewsByWeather(articles: NewsArticle[], temperatureC: number | null): NewsArticle[] {
  if (temperatureC == null) return articles;

  const text = (a: NewsArticle) => `${a.title} ${a.description}`.toLowerCase();

  if (temperatureC < 15) {
    // depressing news
    const keywords = ['recession', 'decline', 'loss', 'crime', 'war', 'inflation', 'crash', 'layoff', 'drought'];
    return articles.filter(a => keywords.some(k => text(a).includes(k)));
  }
  if (temperatureC > 30) {
    // fear-related news
    const keywords = ['fear', 'risk', 'warning', 'heat', 'wildfire', 'storm', 'hurricane', 'pandemic', 'terror'];
    return articles.filter(a => keywords.some(k => text(a).includes(k)));
  }
  // cool weather: winning/happy news
  const keywords = ['wins', 'record', 'growth', 'surge', 'celebrates', 'success', 'award', 'championship', 'profit'];
  return articles.filter(a => keywords.some(k => text(a).includes(k)));
}





