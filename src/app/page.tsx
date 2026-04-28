import Link from 'next/link';

export default function Home() {
  const features = [
    { title: 'Basic Routes', desc: 'Static pages (home, about)', href: '/about' },
    { title: 'Dynamic Routes', desc: '[id] - Route with parameters', href: '/products/1' },
    { title: 'Blog with Slug', desc: '[slug] - URL-friendly routes', href: '/blog/nextjs-guide' },
    { title: 'Catch-all Routes', desc: '[...slug] - Nested routes', href: '/docs/intro' },
    { title: 'API Routes', desc: 'Server endpoints examples', href: '/api-examples' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Next.js Learning Hub
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Comprehensive examples of Next.js routing, API routes, server actions, and major features for your reference
        </p>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-gray-900 mb-12">Explore Examples</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Link
              key={feature.href}
              href={feature.href}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition hover:scale-105"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 mb-4">{feature.desc}</p>
              <span className="text-blue-600 font-medium">View →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Major Next.js Concepts */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-gray-900 mb-12">Major Next.js Concepts</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">🔄 Server & Client Components</h3>
            <p className="text-gray-600 mb-4">By default, components are server components (faster). Use 'use client' for interactivity:</p>
            <pre className="bg-gray-800 text-gray-100 p-4 rounded overflow-x-auto text-sm">
{`'use client'; // For interactive features
export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>
    Count: {count}
  </button>;
}`}
            </pre>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">📡 Data Fetching</h3>
            <p className="text-gray-600 mb-4">Server components can directly fetch data:</p>
            <pre className="bg-gray-800 text-gray-100 p-4 rounded overflow-x-auto text-sm">
{`// app/page.tsx
export default async function Page() {
  const data = await fetch('https://api.example.com/data')
    .then(r => r.json());
  return <div>{data.name}</div>;
}`}
            </pre>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">📝 Server Actions</h3>
            <p className="text-gray-600 mb-4">Handle form submissions on the server:</p>
            <pre className="bg-gray-800 text-gray-100 p-4 rounded overflow-x-auto text-sm">
{`'use server'; // Mark function as server action

export async function submitForm(formData) {
  const email = formData.get('email');
  // Handle on server...
}`}
            </pre>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">🎨 Image Optimization</h3>
            <p className="text-gray-600 mb-4">Use Next.js Image component:</p>
            <pre className="bg-gray-800 text-gray-100 p-4 rounded overflow-x-auto text-sm">
{`import Image from 'next/image';

<Image
  src="/logo.png"
  alt="Logo"
  width={200}
  height={100}
  priority
/>`}
            </pre>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">🔗 Metadata & SEO</h3>
            <p className="text-gray-600 mb-4">Set page metadata for SEO:</p>
            <pre className="bg-gray-800 text-gray-100 p-4 rounded overflow-x-auto text-sm">
{`export const metadata = {
  title: 'My Page',
  description: 'Page description',
  openGraph: {
    title: 'OG Title',
    description: 'OG Description'
  }
};`}
            </pre>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">🚀 App Router Basics</h3>
            <p className="text-gray-600 mb-4">File-based routing structure:</p>
            <pre className="bg-gray-800 text-gray-100 p-4 rounded overflow-x-auto text-sm">
{`app/
  layout.tsx         → Root layout
  page.tsx           → / route
  about/
    page.tsx         → /about
  blog/
    [slug]/
      page.tsx       → /blog/[slug]
  api/
    route.ts         → /api/*`}
            </pre>
          </div>
        </div>
      </section>

      {/* Route Examples */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Route Types Covered</h2>
        <div className="bg-white rounded-lg shadow p-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-lg mb-4 text-blue-600">✅ Implemented</h4>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Basic routes (/about)</li>
                <li>✓ Dynamic routes (/products/[id])</li>
                <li>✓ Dynamic segments ([slug])</li>
                <li>✓ Catch-all routes ([...slug])</li>
                <li>✓ Optional catch-all ([[...slug]])</li>
                <li>✓ API routes (/api/*)</li>
                <li>✓ Middleware examples</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4 text-purple-600">🎯 Advanced Features</h4>
              <ul className="space-y-2 text-gray-700">
                <li>📊 Server-side rendering (SSR)</li>
                <li>⚡ Static generation (SSG)</li>
                <li>🔄 Server Components</li>
                <li>🎭 Client Components</li>
                <li>📝 Form handling</li>
                <li>🔐 Middleware & Auth</li>
                <li>🌐 Internationalization ready</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Getting Started */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Getting Started</h2>
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-lg p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Quick Navigation</h3>
          <p className="mb-6">Use the navigation menu above to explore different route types and features:</p>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="font-semibold mb-2">Basic Example:</p>
              <Link href="/about" className="text-blue-100 hover:text-white">
                → Go to /about
              </Link>
            </div>
            <div>
              <p className="font-semibold mb-2">Dynamic Route:</p>
              <Link href="/products/123" className="text-blue-100 hover:text-white">
                → Go to /products/123
              </Link>
            </div>
            <div>
              <p className="font-semibold mb-2">Nested Dynamic:</p>
              <Link href="/blog/getting-started-with-nextjs" className="text-blue-100 hover:text-white">
                → Go to /blog/getting-started
              </Link>
            </div>
            <div>
              <p className="font-semibold mb-2">Catch-all:</p>
              <Link href="/docs/guides/routing/advanced" className="text-blue-100 hover:text-white">
                → Go to /docs/guides/routing/advanced
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
