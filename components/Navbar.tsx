"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const categories = [
  { name: "Home", href: "/" },
  { name: "Politics", href: "/category/politics" },
  { name: "Business", href: "/category/business" },
  { name: "Technology", href: "/category/technology" },
  { name: "Sports", href: "/category/sports" },
  { name: "Entertainment", href: "/category/entertainment" },
  { name: "World", href: "/category/world" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="bg-white text-gray-900 shadow-md">

      <div className="max-w-7xl mx-auto px-6 py-5">

        <Link href="/" className="text-3xl font-bold">
          News<span className="text-red-600">Now</span>
        </Link>

      </div>

      <nav className="bg-gray-900 text-white">

        <div className="max-w-7xl mx-auto flex px-4 overflow-x-auto">

          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className={`px-4 py-4 whitespace-nowrap transition-colors ${
                pathname === category.href
                  ? "bg-red-600 text-white"
                  : "hover:bg-gray-800"
              }`}
            >
              {category.name}
            </Link>
          ))}

        </div>

      </nav>

    </header>
  );
}