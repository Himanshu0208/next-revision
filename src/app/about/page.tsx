import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'About page - Basic static route example in Next.js'
};

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">About Us</h1>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">📖 Route Type: Basic Static Route</h2>
          <p className="text-gray-700 mb-4">
            This page is at <code className="bg-gray-100 px-2 py-1 rounded">/about</code> and uses a <strong>basic static route</strong>.
          </p>
          <p className="text-gray-700 mb-4">
            The file structure is:
          </p>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded mb-4">
{`app/
  about/
    page.tsx  → /about route`}
          </pre>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What is a Basic Route?</h2>
          <p className="text-gray-700 mb-4">
            A basic route is created when you have a <code className="bg-gray-100 px-2 py-1 rounded">page.tsx</code> file in a folder.
          </p>
          <ul className="space-y-3 text-gray-700">
            <li>✓ Simple file-based routing</li>
            <li>✓ URL path matches folder structure</li>
            <li>✓ Supports metadata, layouts, and error handling</li>
            <li>✓ Can be SSG (Static Site Generation) or SSR (Server-Side Rendering)</li>
          </ul>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">📋 Page Structure</h2>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto">
{`// app/about/page.tsx
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'About page'
};

export default function About() {
  return (
    <div>
      <h1>About Page</h1>
      <p>This is a static route</p>
    </div>
  );
}`}
          </pre>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
            <h3 className="text-lg font-bold text-blue-900 mb-3">✨ Advantages</h3>
            <ul className="space-y-2 text-blue-800">
              <li>• Very fast (pre-rendered)</li>
              <li>• SEO friendly</li>
              <li>• Simple to create</li>
              <li>• Perfect for static content</li>
            </ul>
          </div>
          <div className="bg-green-50 rounded-lg p-6 border border-green-200">
            <h3 className="text-lg font-bold text-green-900 mb-3">🎯 Use Cases</h3>
            <ul className="space-y-2 text-green-800">
              <li>• About/Contact pages</li>
              <li>• Privacy policies</li>
              <li>• Terms of service</li>
              <li>• Landing pages</li>
            </ul>
          </div>
        </div>

        <div className="bg-amber-50 rounded-lg p-6 border border-amber-200 mb-8">
          <h3 className="text-lg font-bold text-amber-900 mb-3">⚡ Performance</h3>
          <p className="text-amber-800 mb-2">
            This page is <strong>pre-rendered at build time</strong>, making it extremely fast to serve.
          </p>
          <p className="text-amber-800">
            Next.js automatically optimizes this route for the best performance.
          </p>
        </div>

        <div className="flex gap-4">
          <Link
            href="/"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            ← Back to Home
          </Link>
          <Link
            href="/products/1"
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition"
          >
            Next: Dynamic Routes →
          </Link>
        </div>
      </div>
    </div>
  );
}
