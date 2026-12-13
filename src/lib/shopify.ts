import {createStorefrontApiClient} from '@shopify/storefront-api-client';

export function getShopifyClient() {
  const domain = import.meta.env.VITE_SHOPIFY_DOMAIN;
  const token = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN;
  if (!domain || !token) return null;
  return createStorefrontApiClient({
    storeDomain: domain,
    apiVersion: '2024-10',
    publicAccessToken: token,
  });
}

export function getShopifyServerClient() {
  const domain = process.env.VITE_SHOPIFY_DOMAIN || process.env.SHOPIFY_DOMAIN;
  const token = process.env.VITE_SHOPIFY_STOREFRONT_TOKEN || process.env.SHOPIFY_STOREFRONT_TOKEN;
  if (!domain || !token) return null;
  return createStorefrontApiClient({
    storeDomain: domain,
    apiVersion: '2024-10',
    privateAccessToken: token,
  });
}