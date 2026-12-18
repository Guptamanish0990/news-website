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
    "https://github.com/Guptamanish0990/news-website";

  const categories = [
    "Home",
    "Politics",
    "Business",
    "Technology",
    "Sports",
    "Entertainment",
    "World",
  ];

  const socialLinks = [
    {
      url: githubUrl,
      label: "GitHub",
      icon: GitBranch,
    },
    {
      url: portfolioUrl,
      label: "Portfolio",
      icon: Globe,
    },
    {
      url: "mailto:manishgupta.webdev@gmail.com",
      label: "Email",
      icon: Mail,
    },
  ];

  return (
    <footer className="w-full bg-gray-900 text-white border-t border-red-600">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">

        {/* Main Footer */}

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 items-start gap-3">

          {/* Website Details */}

          <div className="min-w-0">

            <Link
              href="/"
              className="text-xl font-extrabold leading-tight"
            >
              News<span className="text-red-500">Now</span>
            </Link>

            <p className="text-xs text-gray-400 mt-1">
              Stay informed. Stay updated.
            </p>

            {/* Social Links */}

            <div className="flex items-center gap-2 mt-2">

              {socialLinks.map(
                ({ url, label, icon: Icon }) => (

                  <a
                    key={label}
                    href={url}
                    target={
                      label === "Email" ? undefined : "_blank"
                    }
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 hover:bg-red-600 transition-colors"
                  >
                    <Icon size={15} />
                  </a>

                )
              )}

            </div>

          </div>

          {/* Developer Details */}

          <div className="min-w-0 min-[480px]:text-right">

            <p className="text-xs text-gray-400">
              Designed & Developed by
            </p>

            <h3 className="text-sm font-bold leading-snug mt-0.5">
              Manish Rajkumar Gupta
            </h3>

            <p className="text-xs text-gray-400 mt-0.5">
              Frontend & Web Developer
            </p>

            <div className="flex items-center min-[480px]:justify-end gap-1 text-xs text-gray-400 mt-1">

              <MapPin
                size={12}
                className="text-red-500 shrink-0"
              />

              Mumbai, India

            </div>

            <div className="flex flex-wrap min-[480px]:justify-end gap-x-3 gap-y-1 mt-1.5">

              <a
                href={portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-red-400 hover:text-red-300"
              >
                Portfolio ↗
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-red-400 hover:text-red-300"
              >
                GitHub ↗
              </a>

            </div>

          </div>

        </div>

        {/* Category Navigation */}

        <nav
          aria-label="Footer navigation"
          className="border-t border-gray-800 mt-3 pt-3 flex flex-wrap justify-center gap-x-5 gap-y-2"
        >

          {categories.map((category) => (

            <Link
              key={category}
              href={
                category === "Home"
                  ? "/"
                  : `/category/${category.toLowerCase()}`
              }
              className="text-xs text-gray-400 hover:text-red-500 transition-colors"
            >
              {category}
            </Link>

          ))}

        </nav>

        {/* Copyright Section */}

        <div className="border-t border-gray-800 mt-3 pt-3 flex flex-wrap justify-center sm:justify-between items-center gap-x-4 gap-y-2">

          <p className="text-xs text-gray-400 text-center">
            © 2026 NewsNow. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-gray-400">

            <span>Built with</span>

            <Heart
              size={12}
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
              NewsAPI
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}