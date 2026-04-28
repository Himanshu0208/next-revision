// Search API route with query parameters
// Usage: /api/search?q=nextjs&limit=10

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q') || '';
  const limit = searchParams.get('limit') || '10';

  if (!query) {
    return Response.json(
      { error: 'Query parameter "q" is required' },
      { status: 400 }
    );
  }

  // Mock search results
  const allResults = [
    'Next.js Documentation',
    'Next.js API Routes',
    'Next.js Routing Guide',
    'Next.js Image Optimization',
    'Next.js TypeScript Support',
    'Next.js Middleware',
    'Next.js Server Components',
    'Next.js ISR (Incremental Static Regeneration)',
  ];

  const results = allResults
    .filter(r => r.toLowerCase().includes(query.toLowerCase()))
    .slice(0, parseInt(limit as string));

  return Response.json({
    query,
    limit: parseInt(limit as string),
    count: results.length,
    results,
    timestamp: new Date().toISOString()
  });
}
