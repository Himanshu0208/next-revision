import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold">
            Next.js Learn
          </Link>

          <ul className="flex gap-6 text-sm">
            <li>
              <Link href="/" className="hover:text-gray-200 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-gray-200 transition">
                About
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-gray-200 transition">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-gray-200 transition">
                Products
              </Link>
            </li>
            <li>
              <Link href="/api-examples" className="hover:text-gray-200 transition">
                API Examples
              </Link>
            </li>
            <li>
              <Link href="/docs" className="hover:text-gray-200 transition">
                Docs
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
