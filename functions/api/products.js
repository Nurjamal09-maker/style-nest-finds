// functions/api/products.js
// Cloudflare Pages Function
// GET  → returns product list (public)
// POST → saves product list (requires ADMIN_PASSWORD env var)

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function onRequest(context) {
  const { request, env } = context;

  // Handle CORS preflight
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  // ---- GET: Return product list ----
  if (request.method === 'GET') {
    try {
      const data = await env.PRODUCTS_KV.get('products', { type: 'json' });
      const products = data || [];
      return new Response(JSON.stringify(products), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    } catch (err) {
      return new Response(JSON.stringify([]), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
  }

  // ---- POST: Save product list (admin only) ----
  if (request.method === 'POST') {
    let body;
    try {
      body = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON body' }), {
        status: 400,
        headers: corsHeaders,
      });
    }

    const adminPassword = env.ADMIN_PASSWORD;

    if (!adminPassword) {
      return new Response(
        JSON.stringify({ error: 'ADMIN_PASSWORD not set. Add it in Cloudflare Pages → Settings → Environment variables.' }),
        { status: 500, headers: corsHeaders }
      );
    }

    if (body.password !== adminPassword) {
      return new Response(JSON.stringify({ error: 'Wrong password' }), {
        status: 401,
        headers: corsHeaders,
      });
    }

    if (!Array.isArray(body.products)) {
      return new Response(JSON.stringify({ error: '"products" must be an array' }), {
        status: 400,
        headers: corsHeaders,
      });
    }

    await env.PRODUCTS_KV.put('products', JSON.stringify(body.products));

    return new Response(
      JSON.stringify({ success: true, count: body.products.length }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  return new Response(JSON.stringify({ error: 'Method not allowed' }), {
    status: 405,
    headers: corsHeaders,
  });
}
