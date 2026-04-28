import Link from 'next/link';
import { Metadata } from 'next';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Product ${id}`,
    description: `Details for product ${id}`
  };
}

export async function generateStaticParams() {
  // Pre-generate routes for products 1-10
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' },
    { id: '5' },
  ];
}

const products: Record<string, {
  name: string;
  price: number;
  description: string;
  image: string;
}> = {
  '1': {
    name: 'Next.js Pro Bundle',
    price: 99,
    description: 'Everything you need to master Next.js framework',
    image: '🚀'
  },
  '2': {
    name: 'React Guide',
    price: 49,
    description: 'Complete React fundamentals course',
    image: '⚛️'
  },
  '3': {
    name: 'TypeScript Essentials',
    price: 79,
    description: 'Learn TypeScript from scratch',
    image: '📘'
  },
  '4': {
    name: 'API Design Course',
    price: 89,
    description: 'Build scalable REST and GraphQL APIs',
    image: '🔌'
  },
  '5': {
    name: 'DevOps Bootcamp',
    price: 129,
    description: 'CI/CD, Docker, Kubernetes, and more',
    image: '⚙️'
  },
};

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = products[id] || {
    name: 'Product Not Found',
    price: 0,
    description: 'This product does not exist',
    image: '❌'
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Product #{id}</h1>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Product Info */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="text-6xl mb-6">{product.image}</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h2>
            <p className="text-3xl font-bold text-green-600 mb-4">${product.price}</p>
            <p className="text-gray-700 text-lg mb-6">{product.description}</p>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition w-full">
              Add to Cart
            </button>
          </div>

          {/* Route Info */}
          <div className="space-y-4">
            <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
              <h3 className="text-xl font-bold text-blue-900 mb-3">🔗 Dynamic Route Type</h3>
              <p className="text-blue-800 mb-3">
                This page uses a <strong>dynamic route</strong> with parameter <code className="bg-blue-100 px-2 py-1 rounded">[id]</code>
              </p>
              <pre className="bg-gray-900 text-gray-100 p-3 rounded text-sm">
{`app/
  products/
    [id]/
      page.tsx  → /products/1 /products/2`}
              </pre>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">📝 File Structure</h3>
              <pre className="bg-gray-900 text-gray-100 p-3 rounded text-sm overflow-x-auto">
{`// app/products/[id]/page.tsx
interface Props {
  params: Promise<{ id: string }>;
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  return <div>Product {id}</div>;
}`}
              </pre>
            </div>

            <div className="bg-purple-50 rounded-lg p-6 border border-purple-200">
              <h3 className="text-lg font-bold text-purple-900 mb-3">✨ Features</h3>
              <ul className="space-y-2 text-purple-800 text-sm">
                <li>✓ SEO metadata per product</li>
                <li>✓ Pre-rendered common routes</li>
                <li>✓ On-demand ISR for new products</li>
                <li>✓ Type-safe parameters</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Other Products */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Other Products</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {Object.entries(products).map(([productId, p]) => (
              <Link
                key={productId}
                href={`/products/${productId}`}
                className={`p-4 rounded-lg border-2 transition ${
                  productId === id
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-400'
                }`}
              >
                <div className="text-3xl mb-2">{p.image}</div>
                <div className="text-sm font-semibold text-gray-900">{p.name}</div>
                <div className="text-green-600 font-bold">${p.price}</div>
              </Link>
            ))}
          </div>
        </div>

        {/* Code Example */}
        <div className="bg-gray-900 rounded-lg p-6 mb-8 overflow-x-auto">
          <h3 className="text-white font-bold mb-4">💡 How Dynamic Routes Work</h3>
          <pre className="text-gray-100 text-sm">
{`// The [id] is a dynamic segment that can be any value
URL: /products/1 → params.id = "1"
URL: /products/123 → params.id = "123"
URL: /products/my-product → params.id = "my-product"

// Use generateStaticParams to pre-render common routes
export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }];
}

// Use the params to fetch data
export default async function Page({ params }: Props) {
  const { id } = await params;
  const product = await fetchProduct(id);
  return <div>{product.name}</div>;
}`}
          </pre>
        </div>

        <div className="flex gap-4">
          <Link
            href="/about"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            ← Previous: Basic Routes
          </Link>
          <Link
            href="/blog/nextjs-guide"
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition"
          >
            Next: [slug] Routes →
          </Link>
        </div>
      </div>
    </div>
  );
}
