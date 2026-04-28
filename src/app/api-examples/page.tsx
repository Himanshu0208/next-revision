import Link from 'next/link';

export const metadata = {
  title: 'API Examples',
  description: 'Learn about Next.js API routes'
};

async function fetchApiExample(endpoint: string) {
  try {
    const response = await fetch(`http://localhost:3000/api${endpoint}`, {
      next: { revalidate: 60 }
    });
    if (!response.ok) throw new Error('Failed');
    return await response.json();
  } catch {
    return null;
  }
}

export default async function ApiExamples() {
  // Note: These will fail in development if the API routes aren't running
  // but the page will still load

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">API Routes Examples</h1>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">🔌 What are API Routes?</h2>
            <p className="text-gray-700 mb-4">
              API routes allow you to create backend endpoints directly in your Next.js app.
              They're created by adding files in the app/api directory.
            </p>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Built-in backend functionality</li>
              <li>✓ No separate server needed</li>
              <li>✓ Handle GET, POST, PUT, DELETE, etc.</li>
              <li>✓ Access to database directly</li>
              <li>✓ Secure server logic</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">📁 File Structure</h2>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto text-sm">
{`app/
  api/
    hello/
      route.ts          → GET /api/hello
    users/
      route.ts          → /api/users
      [id]/
        route.ts        → /api/users/[id]
    posts/
      [id]/
        route.ts        → /api/posts/[id]`}
            </pre>
          </div>
        </div>

        {/* API Endpoints */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Simple GET */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">1️⃣ Simple GET Route</h3>
            <p className="text-gray-700 mb-4">Basic endpoint that returns JSON:</p>
            <code className="block bg-gray-100 p-3 rounded mb-4 text-sm">GET /api/hello</code>
            <pre className="bg-gray-900 text-gray-100 p-3 rounded text-xs overflow-x-auto mb-3">
{`// app/api/hello/route.ts
export async function GET() {
  return Response.json({
    message: 'Hello, World!',
    timestamp: new Date()
  });
}`}
            </pre>
            <Link
              href="/api/hello"
              className="text-blue-600 hover:underline text-sm"
              target="_blank"
            >
              Try it →
            </Link>
          </div>

          {/* Dynamic Param */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">2️⃣ Dynamic Route Parameters</h3>
            <p className="text-gray-700 mb-4">API route with URL parameters:</p>
            <code className="block bg-gray-100 p-3 rounded mb-4 text-sm">GET /api/users/[id]</code>
            <pre className="bg-gray-900 text-gray-100 p-3 rounded text-xs overflow-x-auto mb-3">
{`// app/api/users/[id]/route.ts
export async function GET(req, { params }) {
  const { id } = await params;
  return Response.json({
    userId: id,
    name: 'User ' + id,
    email: 'user' + id + '@example.com'
  });
}`}
            </pre>
            <Link
              href="/api/users/123"
              className="text-blue-600 hover:underline text-sm"
              target="_blank"
            >
              Try it → /api/users/123
            </Link>
          </div>

          {/* POST Request */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">3️⃣ POST Request Handling</h3>
            <p className="text-gray-700 mb-4">Handle form data and JSON:</p>
            <code className="block bg-gray-100 p-3 rounded mb-4 text-sm">POST /api/posts</code>
            <pre className="bg-gray-900 text-gray-100 p-3 rounded text-xs overflow-x-auto mb-3">
{`// app/api/posts/route.ts
export async function POST(request) {
  const data = await request.json();
  return Response.json({
    success: true,
    received: data,
    id: Math.random()
  });
}`}
            </pre>
          </div>

          {/* Query Parameters */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">4️⃣ Query Parameters</h3>
            <p className="text-gray-700 mb-4">Extract query string parameters:</p>
            <code className="block bg-gray-100 p-3 rounded mb-4 text-sm">GET /api/search?q=nextjs</code>
            <pre className="bg-gray-900 text-gray-100 p-3 rounded text-xs overflow-x-auto mb-3">
{`// app/api/search/route.ts
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');
  return Response.json({
    query,
    results: ['Result for ' + query]
  });
}`}
            </pre>
            <Link
              href="/api/search?q=nextjs"
              className="text-blue-600 hover:underline text-sm"
              target="_blank"
            >
              Try it →
            </Link>
          </div>
        </div>

        {/* Request/Response Example */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">🔄 Complete Example: Full CRUD API</h2>
          <pre className="bg-gray-900 text-gray-100 p-6 rounded overflow-x-auto">
{`// app/api/items/[id]/route.ts

const items = [
  { id: '1', name: 'Item 1', completed: false },
  { id: '2', name: 'Item 2', completed: true }
];

// GET /api/items/1
export async function GET(request, { params }) {
  const { id } = await params;
  const item = items.find(i => i.id === id);
  if (!item) {
    return Response.json({ error: 'Not found' }, { status: 404 });
  }
  return Response.json(item);
}

// PUT /api/items/1
export async function PUT(request, { params }) {
  const { id } = await params;
  const data = await request.json();
  const item = items.find(i => i.id === id);
  if (item) {
    Object.assign(item, data);
  }
  return Response.json(item);
}

// DELETE /api/items/1
export async function DELETE(request, { params }) {
  const { id } = await params;
  const index = items.findIndex(i => i.id === id);
  if (index > -1) {
    items.splice(index, 1);
  }
  return Response.json({ deleted: true });
}`}
          </pre>
        </div>

        {/* Testing APIs */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">🧪 How to Test API Routes</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-blue-900 mb-3">Using Browser</h3>
              <p className="text-blue-800 mb-3">For GET requests, just visit:</p>
              <code className="block bg-gray-900 text-gray-100 p-3 rounded text-sm mb-2">
                http://localhost:3000/api/hello
              </code>
            </div>
            <div>
              <h3 className="font-bold text-blue-900 mb-3">Using curl</h3>
              <p className="text-blue-800 mb-3">For POST requests:</p>
              <code className="block bg-gray-900 text-gray-100 p-3 rounded text-sm mb-2">
                {`curl -X POST http://localhost:3000/api/posts \\
  -H "Content-Type: application/json" \\
  -d '{"title":"Hello"}'`}
              </code>
            </div>
            <div>
              <h3 className="font-bold text-blue-900 mb-3">Using Thunder Client</h3>
              <p className="text-blue-800">VS Code extension for API testing</p>
            </div>
            <div>
              <h3 className="font-bold text-blue-900 mb-3">Using Postman</h3>
              <p className="text-blue-800">Professional API testing tool</p>
            </div>
          </div>
        </div>

        {/* Advanced Features */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">🚀 Advanced Features</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-bold text-gray-900 mb-2">⚡ CORS Handling</h3>
              <pre className="bg-gray-900 text-gray-100 p-3 rounded text-sm">
{`export async function GET(request) {
  return Response.json(data, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/json'
    }
  });
}`}
              </pre>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">🔐 Authentication</h3>
              <pre className="bg-gray-900 text-gray-100 p-3 rounded text-sm">
{`export async function GET(request) {
  const auth = request.headers.get('authorization');
  if (!auth) {
    return Response.json({}, { status: 401 });
  }
  return Response.json({ authenticated: true });
}`}
              </pre>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">📊 File Upload</h3>
              <pre className="bg-gray-900 text-gray-100 p-3 rounded text-sm">
{`export async function POST(request) {
  const formData = await request.formData();
  const file = formData.get('file');
  // Process file...
  return Response.json({ uploaded: true });
}`}
              </pre>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <Link
            href="/docs/api"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            ← Previous: Docs
          </Link>
          <Link
            href="/"
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
