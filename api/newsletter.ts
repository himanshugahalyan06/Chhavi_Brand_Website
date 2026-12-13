/**
 * Serverless newsletter signup endpoint.
 * Subscribes an email to Shopify customer email marketing.
 * Works on Vercel (/api/newsletter.ts) and Netlify (/.netlify/functions/newsletter).
 */
import {createServerClient} from '@shopify/storefront-api-client';

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({error: 'Method not allowed'}), {status: 405});
  }

  const domain = process.env.VITE_SHOPIFY_DOMAIN || process.env.SHOPIFY_DOMAIN;
  const token = process.env.VITE_SHOPIFY_STOREFRONT_TOKEN || process.env.SHOPIFY_STOREFRONT_TOKEN;

  if (!domain || !token) {
    return new Response(JSON.stringify({error: 'Shopify not configured'}), {status: 500});
  }

  let body: {email: string};
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({error: 'Invalid JSON'}), {status: 400});
  }

  const {email} = body;
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return new Response(JSON.stringify({error: 'Invalid email'}), {status: 400});
  }

  try {
    const client = createServerClient({
      storeDomain: domain,
      apiVersion: '2024-10',
      privateAccessToken: token,
    });

    // Shopify Storefront API: customerCreate + customerUpdate for marketing consent
    // Note: Storefront API customerCreate requires the customerAccessToken flow.
    // For newsletter signup, we use the customerCreate mutation with marketingOptIn.
    await client.customer.create({
      email,
      firstName: '',
      lastName: '',
      phone: '',
      marketingOptIn: true,
    });

    return new Response(JSON.stringify({success: true, message: 'Subscribed'}), {status: 200});
  } catch (err: any) {
    // Customer may already exist - that's OK for newsletter purposes
    if (err?.message?.includes('already exists') || err?.message?.includes('duplicate')) {
      return new Response(JSON.stringify({success: true, message: 'Already subscribed'}), {status: 200});
    }
    return new Response(JSON.stringify({error: err?.message || 'Subscription failed'}), {status: 500});
  }
}