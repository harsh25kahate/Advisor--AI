import productCatalog from '../../data/productCatalog.json';
import { AI_CONFIG } from '../config/aiConfig.js';
import Constants from 'expo-constants';

class GoogleSemanticSearchEngine {
  constructor() {
    this.products = Array.isArray(productCatalog) ? productCatalog : [];
    this.embeddingCache = new Map();
    this.productEmbeddings = new Map();
  }

  get model() {
    return AI_CONFIG?.GOOGLE?.MODELS?.EMBEDDING || 'text-embedding-004';
  }

  get embedApiUrl() {
    const extra =
      (Constants?.expoConfig && Constants.expoConfig.extra) ||
      (Constants?.manifest && Constants.manifest.extra) ||
      {};
    const url = AI_CONFIG?.GOOGLE?.EMBED_API_URL || extra.EMBED_API_URL || '';
    return url;
  }

  async searchProducts(userQuery, maxResults = 5) {
    if (!userQuery || typeof userQuery !== 'string') return [];
    const query = userQuery.trim();
    if (query.length < 2) return [];

    const queryEmbedding = await this.generateEmbedding(query);
    if (!Array.isArray(queryEmbedding) || queryEmbedding.length === 0)
      return [];

    const scored = [];
    for (const product of this.products) {
      const productText = this.createProductText(product);
      const productEmbedding = await this.getProductEmbedding(productText);
      const similarity = this.calculateCosineSimilarity(
        queryEmbedding,
        productEmbedding
      );

      let score = similarity * 100;
      if (productText.toLowerCase().includes(query.toLowerCase())) score += 25;

      scored.push({ product, score });
    }

    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, maxResults)
      .map((s) => s.product);
  }

  async getProductEmbedding(productText) {
    if (this.productEmbeddings.has(productText))
      return this.productEmbeddings.get(productText);
    const emb = await this.generateEmbedding(productText);
    this.productEmbeddings.set(productText, emb);
    return emb;
  }

  async generateEmbedding(text) {
    if (this.embeddingCache.has(text)) return this.embeddingCache.get(text);

    const apiUrl = this.embedApiUrl;
    if (!apiUrl) return [];

    try {
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, model: this.model }),
      });
      const data = await res.json();
      if (!res.ok) return [];
      const values = data?.embedding;
      if (!Array.isArray(values) || values.length === 0) return [];
      const normalized = this.normalizeVector(values);
      this.embeddingCache.set(text, normalized);
      return normalized;
    } catch {
      return [];
    }
  }

  createProductText(p) {
    return `${p.product_name} ${p.brand} ${p.category} ${p.description}`;
  }

  calculateCosineSimilarity(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b)) return 0;
    let dot = 0,
      n1 = 0,
      n2 = 0;
    const L = Math.min(a.length, b.length);
    for (let i = 0; i < L; i++) {
      dot += a[i] * b[i];
      n1 += a[i] * a[i];
      n2 += b[i] * b[i];
    }
    if (n1 === 0 || n2 === 0) return 0;
    return dot / (Math.sqrt(n1) * Math.sqrt(n2));
  }

  normalizeVector(v) {
    const n = Math.sqrt(v.reduce((s, x) => s + x * x, 0));
    return n === 0 ? v : v.map((x) => x / n);
  }

  getAllProducts() {
    return this.products;
  }
  getSearchStats() {
    return {
      totalQueries: this.embeddingCache.size,
      productEmbeddings: this.productEmbeddings.size,
      cacheSize: this.embeddingCache.size,
    };
  }
}

const engine = new GoogleSemanticSearchEngine();
export async function searchProducts(q, m = 5) {
  try {
    return await engine.searchProducts(q, m);
  } catch {
    return [];
  }
}
export function getAllProducts() {
  return engine.getAllProducts();
}
export function getSearchStats() {
  return engine.getSearchStats();
}
export default { searchProducts, getAllProducts, getSearchStats };
