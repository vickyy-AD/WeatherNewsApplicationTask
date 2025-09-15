import {makeAutoObservable, runInAction} from 'mobx';
import {NewsArticle} from '../types';
import {fetchTopHeadlines} from '../services/newsService';

export class NewsStore {
  articles: NewsArticle[] = [];
  loading = false;
  error: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  async load(categories: string[]) {
    this.loading = true;
    this.error = null;
    try {
      const res = await fetchTopHeadlines(categories);
      runInAction(() => {
        this.articles = res;
        this.loading = false;
      });
    } catch (e: any) {
      runInAction(() => {
        this.error = e?.message ?? 'Failed to load news';
        this.loading = false;
      });
    }
  }
}

export const newsStore = new NewsStore();



