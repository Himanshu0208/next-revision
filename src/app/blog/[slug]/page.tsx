import Link from 'next/link';
import { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const posts: Record<string, { title: string; description: string }> = {
    'nextjs-guide': {
      title: 'Complete Next.js Guide',
      description: 'Everything you need to know about Next.js'
    },
    'routing-basics': {
      title: 'Next.js Routing Basics',
      description: 'Learn file-based routing in Next.js'
    },
    'seo-optimization': {
      title: 'SEO Optimization in Next.js',
      description: 'Best practices for SEO with Next.js'
    }
  };

  const post = posts[slug];
  return {
    title: post?.title || 'Blog Post',
    description: post?.description || 'Blog post'
  };
}

export async function generateStaticParams() {
  return [
    { slug: 'nextjs-guide' },
    { slug: 'routing-basics' },
    { slug: 'seo-optimization' },
  ];
}

const posts: Record<string, {
  title: string;
  author: string;
  date: string;
  content: string;
  readTime: string;
}> = {
  'nextjs-guide': {
    title: 'Complete Next.js Guide',
    author: 'Sarah Chen',
    date: '2025-03-15',
    readTime: '8 min read',
    content: `
Next.js is a React framework that makes it easy to build fast, SEO-friendly web applications.

## Why Next.js?

1. **File-based Routing**: No need to configure routes manually
2. **Server Components**: Reduce JavaScript sent to browser
3. **API Routes**: Backend in the same repository
4. **Image Optimization**: Automatic image optimization
5. **Built-in SEO**: Easy metadata and structured data

## Getting Started

Next.js uses the App Router (modern) or Pages Router (legacy). The App Router is the recommended approach.

### File Structure
- app/layout.tsx - Root layout
- app/page.tsx - Home page
- app/about/page.tsx - /about route
- app/blog/[slug]/page.tsx - Dynamic route

## Server vs Client Components

Server components are the default and are rendered on the server, making them more secure and efficient. Use 'use client' directive for interactive components.
    `
  },
  'routing-basics': {
    title: 'Next.js Routing Basics',
    author: 'John Developer',
    date: '2025-03-10',
    readTime: '6 min read',
    content: `
Next.js uses a file-based routing system based on the app directory structure.

## Basic Routing

- app/page.tsx → /
- app/about/page.tsx → /about
- app/blog/[slug]/page.tsx → /blog/any-slug-here

## Dynamic Routes

Dynamic routes use square brackets: [paramName]

You can have multiple dynamic segments:
- app/[org]/[repo]/page.tsx → /next/next-router/slug

## Catch-all Routes

Use [...slug] to catch all segments:
- app/docs/[...slug]/page.tsx → /docs/a/b/c/d

## Optional Catch-all

Use [[...slug]] for optional catch-all:
- app/docs/[[...slug]]/page.tsx → /docs and /docs/any/slug/here
    `
  },
  'seo-optimization': {
    title: 'SEO Optimization in Next.js',
    author: 'Emma SEO',
    date: '2025-03-05',
    readTime: '7 min read',
    content: `
SEO is crucial for web applications. Next.js makes it easy to optimize your site for search engines.

## Metadata API

Use the Metadata API to set page-specific metadata:

export const metadata = {
  title: 'Page Title',
  description: 'Page description',
  keywords: ['next.js', 'seo']
};

## Dynamic Metadata

For dynamic pages, use generateMetadata:

export async function generateMetadata({ params }) {
  const post = await getPost(params.id);
  return { title: post.title };
}

## Structured Data

Add JSON-LD for rich snippets and enhanced search results.

## Performance

Lighthouse scores are crucial for SEO. Next.js helps with:
- Code splitting
- Image optimization
- Font optimization
- Script optimization
    `
  }
};

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = posts[slug] || {
    title: 'Post Not Found',
    author: 'Unknown',
    date: new Date().toISOString().split('T')[0],
    readTime: '0 min',
    content: 'This blog post does not exist.'
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-3xl mx-auto px-6 py-20">
        {/* Header */}
        <article className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>

          <div className="flex items-center gap-4 text-gray-600 mb-6 pb-6 border-b">
            <span>By {post.author}</span>
            <span>•</span>
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none text-gray-700 whitespace-pre-wrap mb-8">
            {post.content}
          </div>

          {/* Post Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-bold text-blue-900 mb-3">🔗 Route Type: [slug] Dynamic Route</h3>
            <p className="text-blue-800 mb-3">
              This URL is <code className="bg-blue-100 px-2 py-1 rounded">/blog/{slug}</code>, using a dynamic slug parameter.
            </p>
            <pre className="bg-gray-900 text-gray-100 p-3 rounded text-sm mb-3">
{`app/
  blog/
    [slug]/
      page.tsx  → /blog/any-slug-here`}
            </pre>
            <p className="text-blue-800 text-sm">
              The [slug] is perfect for blog posts, products, or any content with URL-friendly identifiers.
            </p>
          </div>

          {/* Code Example */}
          <div className="bg-gray-900 rounded-lg p-6 mb-8">
            <h3 className="text-white font-bold mb-4">💡 Implementation</h3>
            <pre className="text-gray-100 text-sm overflow-x-auto">
{`interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  return { title: post.title };
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map(p => ({ slug: p.slug }));
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  return <article>{post.content}</article>;
}`}
            </pre>
          </div>
        </article>

        {/* Other Posts */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Other Blog Posts</h3>
          <div className="space-y-3">
            {Object.entries(posts).map(([postSlug, p]) => (
              <Link
                key={postSlug}
                href={`/blog/${postSlug}`}
                className={`block p-4 rounded-lg border-2 transition ${
                  postSlug === slug
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-400'
                }`}
              >
                <div className="font-bold text-gray-900">{p.title}</div>
                <div className="text-sm text-gray-600">{p.date}</div>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          <Link
            href="/products/1"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            ← Previous: Dynamic Routes
          </Link>
          <Link
            href="/docs/intro"
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition"
          >
            Next: Catch-all Routes →
          </Link>
        </div>
      </div>
    </div>
  );
}
