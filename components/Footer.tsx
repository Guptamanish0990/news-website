import Link from "next/link";
import {
  GitBranch,
  Globe,
  Mail,
  MapPin,
  Heart,
} from "lucide-react";

export default function Footer() {
  const portfolioUrl =
    "https://guptamanish0990.github.io/Manish_Gupta/#/";

  const githubUrl =
    "https://github.com/guptamanish0990";

  const categories = [
    "Politics",
    "Business",
    "Technology",
    "Sports",
    "Entertainment",
    "World",
  ];

  return (
    <footer className="bg-gray-900 text-white border-t-2 border-red-600">

      <div className="max-w-7xl mx-auto px-5 py-6">

        {/* Main Footer */}

        <div className="flex flex-col md:flex-row justify-between gap-6">

          {/* Website Details */}

          <div>
            <Link href="/" className="text-2xl font-extrabold">
              News<span className="text-red-500">Now</span>
            </Link>

            <p className="text-sm text-gray-400 mt-1">
              Stay informed. Stay updated.
            </p>

            <div className="flex items-center gap-3 mt-3">

              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 bg-gray-800 rounded-full hover:bg-red-600 transition-colors"
              >
                <GitBranch size={16} />
              </a>

              <a
                href={portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Portfolio"
                className="p-2 bg-gray-800 rounded-full hover:bg-red-600 transition-colors"
              >
                <Globe size={16} />
              </a>

              <a
                href="mailto:manishgupta.webdev@gmail.com"
                aria-label="Email developer"
                className="p-2 bg-gray-800 rounded-full hover:bg-red-600 transition-colors"
              >
                <Mail size={16} />
              </a>

            </div>
          </div>

          {/* Developer Details */}

          <div className="md:text-right">

            <p className="text-xs text-gray-400">
              Designed & Developed by
            </p>

            <h3 className="text-base font-bold mt-1">
              Manish Rajkumar Gupta
            </h3>

            <p className="text-sm text-gray-400">
              Frontend & Web Developer
            </p>

            <div className="flex items-center md:justify-end gap-1 mt-1 text-sm text-gray-400">
              <MapPin size={14} className="text-red-500" />
              Mumbai, India
            </div>

            <div className="flex md:justify-end gap-4 mt-2">

              <a
                href={portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-red-400 hover:underline"
              >
                Portfolio ↗
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-red-400 hover:underline"
              >
                GitHub ↗
              </a>

            </div>
          </div>

        </div>

        {/* Category Navigation */}

        <nav
          aria-label="Footer navigation"
          className="border-t border-gray-800 mt-5 pt-4 flex flex-wrap justify-center gap-x-6 gap-y-2"
        >

          <Link
            href="/"
            className="text-sm text-gray-400 hover:text-red-500"
          >
            Home
          </Link>

          {categories.map((category) => (
            <Link
              key={category}
              href={`/category/${category.toLowerCase()}`}
              className="text-sm text-gray-400 hover:text-red-500 transition-colors"
            >
              {category}
            </Link>
          ))}

        </nav>

        {/* Bottom Footer */}

        <div className="border-t border-gray-800 mt-4 pt-4 flex flex-col md:flex-row justify-between items-center gap-2">

          <p className="text-xs text-gray-400 text-center">
            © 2026 NewsNow. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-2 text-xs text-gray-400">

            <span>Built with</span>

            <Heart
              size={13}
              className="text-red-500 fill-red-500"
            />

            <span>Next.js</span>

            <span>•</span>

            <span>TypeScript</span>

            <span>•</span>

            <a
              href="https://newsapi.org"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-400"
            >
              Powered by NewsAPI
            </a>

          </div>

        </div>

      </div>
    </footer>
  );
}