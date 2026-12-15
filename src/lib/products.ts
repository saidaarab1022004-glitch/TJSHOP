import data from "@data/products.json";
import { categories } from "./config";
import type { CategoryId, Product } from "./types";

/**
 * Data access layer. Every page reads products through these functions,
 * so swapping products.json for Shopify, Supabase or an API only means
 * rewriting this file.
 */
const products = data as Product[];

export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return products.find((p) => p.slug === slug);
}

export async function getProductById(id: string): Promise<Product | undefined> {
  return products.find((p) => p.id === id);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return products.filter((p) => p.featured);
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const same = products.filter((p) => p.id !== product.id && p.category === product.category);
  const others = products.filter((p) => p.id !== product.id && p.category !== product.category);
  return [...same, ...others].slice(0, limit);
}

export function getCategory(id: CategoryId) {
  return categories.find((c) => c.id === id);
}
