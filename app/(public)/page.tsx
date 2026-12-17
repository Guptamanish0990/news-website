
import NewsFeed from "@/components/NewsFeed";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">

      <section className="bg-red-600 text-white py-3">
        <div className="max-w-7xl mx-auto px-6">
          <span className="font-bold">
            BREAKING NEWS
          </span>
          <span className="ml-4">
            Explore &apos;today&apos;s top headlines
          </span>
        </div>
      </section>

      <section className="bg-gray-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">

          <h1 className="text-4xl md:text-5xl font-bold">
            Stay Informed. Stay Ahead.
          </h1>

          <p className="text-gray-300 mt-4">
            Discover the latest news from around the world.
          </p>

        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-10">

        <h2 className="text-3xl font-bold mb-8">
          Latest News
        </h2>

        <NewsFeed category="general" />

      </section>

    </div>
  );
}
