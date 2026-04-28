import Link from 'next/link';

interface Props {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const path = slug.join(' / ');
  return {
    title: `Docs: ${path}`,
    description: `Documentation for ${path}`
  };
}

const documentation: Record<string, {
  title: string;
  content: string;
}> = {
  'intro': {
    title: 'Introduction',
    content: `
Next.js is a production-grade React framework with everything you need to build fast, scalable web applications.

## Key Features

- **File-based Routing**: Automatic routing based on folder structure
- **API Routes**: Create API endpoints in /api folder
- **Server Components**: Default to server rendering for security and performance
- **Image Optimization**: Next.js automatically optimizes images
- **Built-in SEO**: Easy metadata configuration
- **TypeScript Support**: Built-in TypeScript support
- **CSS Modules**: Scoped CSS by default
- **Tailwind CSS**: Pre-configured Tailwind support

## Getting Started

npm install -g create-next-app
npx create-next-app@latest my-app
cd my-app
npm run dev

Your app will be available at http://localhost:3000
    `
  },
  'guides/routing/basics': {
    title: 'Routing Basics',
    content: `
## File-based Routing

Next.js uses the file system to define routes. The folder structure in the app directory maps to URL paths.

### File Convention

- page.tsx - Defines the UI unique to a route
- layout.tsx - Shared UI for a segment and its children
- route.ts - Server-side API endpoint
- loading.tsx - Loading UI for a segment
- error.tsx - Error boundary for a segment

### Example Structure

app/
├── page.tsx              → /
├── about/
│   └── page.tsx         → /about
├── blog/
│   └── [slug]/
│       └── page.tsx     → /blog/[slug]
└── api/
    └── posts/
        └── route.ts     → /api/posts

## Dynamic Routes

Use square brackets for dynamic segments: [paramName]
Access the parameter in the component via params.
    `
  },
  'guides/routing/dynamic': {
    title: 'Dynamic Routes',
    content: `
## Dynamic Segments

Dynamic segments are created by wrapping a folder name in square brackets.

### Single Dynamic Segment

app/products/[id]/page.tsx creates a route for /products/1, /products/2, etc.

### Multiple Dynamic Segments

You can have multiple dynamic segments:
app/[org]/[repo]/[branch]/page.tsx creates routes like /my-org/my-repo/main

### Accessing Parameters

interface Props {
  params: Promise<{ id: string }>;
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  return <div>Product: {id}</div>;
}

### Pre-rendering Routes

Use generateStaticParams to pre-render common routes:

export async function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' }
  ];
}

This pre-renders /products/1, /products/2, and /products/3 at build time.
    `
  },
  'guides/routing/advanced': {
    title: 'Advanced Routing',
    content: `
## Catch-all Routes

A catch-all route can match any number of segments. Use [...segmentName]:

app/docs/[...slug]/page.tsx matches:
- /docs/intro
- /docs/guides/routing
- /docs/guides/routing/advanced
- /docs/a/b/c/d/e/f

### Accessing Catch-all Parameters

interface Props {
  params: Promise<{ slug: string[] }>;
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  // slug is an array: ['guides', 'routing', 'advanced']
  return <div>Path: {slug.join('/')}</div>;
}

## Optional Catch-all Routes

Use [[...segmentName]] to make catch-all optional:

app/docs/[[...slug]]/page.tsx matches:
- /docs
- /docs/intro
- /docs/guides/routing/advanced

Useful when you want a page to work both with and without segments.
    `
  },
  'api': {
    title: 'API Routes',
    content: `
## Creating API Routes

API routes are created by adding route.ts files in the app/api directory.

### Example API Route

// app/api/hello/route.ts
export async function GET(request: Request) {
  return Response.json({ message: 'Hello, World!' });
}

### Handling Different Methods

export async function GET(request: Request) {
  return Response.json({ method: 'GET' });
}

export async function POST(request: Request) {
  const data = await request.json();
  return Response.json({ received: data });
}

export async function PUT(request: Request) {
  return Response.json({ method: 'PUT' });
}

export async function DELETE(request: Request) {
  return Response.json({ method: 'DELETE' });
}

### Accessing Route Parameters

// app/api/posts/[id]/route.ts
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  return Response.json({ postId: id });
}

Visit /api/hello in your browser or use curl/Postman to test.
    `
  }
};

function getBreadcrumbs(slug: string[]) {
  return slug.map((segment, index) => ({
    label: segment.charAt(0).toUpperCase() + segment.slice(1),
    href: '/docs/' + slug.slice(0, index + 1).join('/')
  }));
}

export default async function DocsPage({ params }: Props) {
  const { slug } = await params;
  const path = slug.join('/');
  const doc = documentation[path] || {
    title: 'Page Not Found',
    content: 'The documentation page you are looking for does not exist.'
  };
  const breadcrumbs = getBreadcrumbs(slug);

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Sidebar Navigation */}
        <div className="grid md:grid-cols-4 gap-6">
          <aside className="md:col-span-1 h-fit">
            <div className="bg-white rounded-lg shadow p-4">
              <h3 className="font-bold text-gray-900 mb-4">Documentation</h3>
              <nav className="space-y-2 text-sm">
                <Link
                  href="/docs/intro"
                  className="block px-3 py-2 rounded hover:bg-blue-50 text-gray-700"
                >
                  Introduction
                </Link>
                <div>
                  <div className="font-semibold text-gray-900 px-3 py-2">Routing</div>
                  <Link
                    href="/docs/guides/routing/basics"
                    className="block px-5 py-2 rounded hover:bg-blue-50 text-gray-700"
                  >
                    Basics
                  </Link>
                  <Link
                    href="/docs/guides/routing/dynamic"
                    className="block px-5 py-2 rounded hover:bg-blue-50 text-gray-700"
                  >
                    Dynamic Routes
                  </Link>
                  <Link
                    href="/docs/guides/routing/advanced"
                    className="block px-5 py-2 rounded hover:bg-blue-50 text-gray-700"
                  >
                    Advanced
                  </Link>
                </div>
                <Link
                  href="/docs/api"
                  className="block px-3 py-2 rounded hover:bg-blue-50 text-gray-700"
                >
                  API Routes
                </Link>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="md:col-span-3">
            <div className="bg-white rounded-lg shadow p-8">
              {/* Breadcrumbs */}
              <div className="mb-6 text-sm flex items-center gap-2 text-gray-600">
                <Link href="/docs" className="hover:text-blue-600">Docs</Link>
                {breadcrumbs.map((crumb, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span>/</span>
                    <Link href={crumb.href} className="hover:text-blue-600">
                      {crumb.label}
                    </Link>
                  </div>
                ))}
              </div>

              <h1 className="text-4xl font-bold text-gray-900 mb-6">{doc.title}</h1>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 mb-8">
                <h3 className="text-lg font-bold text-purple-900 mb-3">🔗 Route Type: Catch-all [...slug]</h3>
                <p className="text-purple-800 mb-3">
                  This page uses a <strong>catch-all route</strong>. The URL path is:
                </p>
                <p className="font-mono bg-gray-900 text-gray-100 p-3 rounded mb-3">
                  /docs/{path || '(root)'}
                </p>
                <p className="text-purple-800 text-sm">
                  The slug array contains all segments: {JSON.stringify(slug)}
                </p>
              </div>

              {/* Content */}
              <div className="prose prose-lg max-w-none mb-8">
                <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                  {doc.content}
                </div>
              </div>

              {/* Code Example */}
              <div className="bg-gray-900 rounded-lg p-6 mb-8">
                <h3 className="text-white font-bold mb-4">💡 Catch-all Route Implementation</h3>
                <pre className="text-gray-100 text-sm overflow-x-auto">
{`// app/docs/[...slug]/page.tsx

interface Props {
  params: Promise<{ slug: string[] }>;
}

export default async function Page({ params }: Props) {
  const { slug } = await params;

  // slug[0] = 'guides'
  // slug[1] = 'routing'
  // slug[2] = 'advanced'

  return (
    <div>
      <h1>Page: {slug.join(' / ')}</h1>
    </div>
  );
}

// URLs that match:
// /docs/intro → slug = ['intro']
// /docs/guides/routing → slug = ['guides', 'routing']
// /docs/guides/routing/advanced → slug = ['guides', 'routing', 'advanced']`}
                </pre>
              </div>

              {/* Features */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <h4 className="font-bold text-green-900 mb-3">✅ Use Cases</h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>• Documentation sites</li>
                    <li>• Nested menu structures</li>
                    <li>• File browsers</li>
                    <li>• Breadcrumb navigation</li>
                    <li>• Hierarchical content</li>
                  </ul>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h4 className="font-bold text-blue-900 mb-3">✨ Advantages</h4>
                  <ul className="space-y-2 text-blue-800 text-sm">
                    <li>• Single route handles many paths</li>
                    <li>• Access to all segments as array</li>
                    <li>• Great for docs structure</li>
                    <li>• Flexible navigation</li>
                    <li>• SEO friendly</li>
                  </ul>
                </div>
              </div>
            </div>
          </main>
        </div>

        <div className="flex gap-4 mt-8">
          <Link
            href="/blog/nextjs-guide"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            ← Previous: Blog Routes
          </Link>
          <Link
            href="/api-examples"
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition"
          >
            Next: API Routes →
          </Link>
        </div>
      </div>
    </div>
  );
}
