import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PlantCard from "./components/PlantCard";
import SectionTitle from "./components/SectionTitle";

export default function Home() {

  // Trending Plants
  const plants = [
    {
      title: "Snake Plant",
      price: "599",
      image: "/images/snake-plant.png",
    },
    {
      title: "Peace Lily",
      price: "799",
      image: "/images/peace-lily.png",
    },
    {
      title: "Aloe Vera",
      price: "499",
      image: "/images/aloe-vera.png",
    },
    {
      title: "Monstera",
      price: "999",
      image: "/images/monstera.png",
    },
  ];

  // Top Selling Plants
  const topPlants = [
    {
      title: "Fiddle Leaf Fig",
      price: "1299",
      image: "/images/fiddle-leaf-fig.png",
    },
    {
      title: "Rubber Plant",
      price: "899",
      image: "/images/rubber-plant.png",
    },
    {
      title: "Areca Palm",
      price: "1099",
      image: "/images/areca-palm.png",
    },
    {
      title: "ZZ Plant",
      price: "999",
      image: "/images/zz-plant.png",
    },
  ];

  // Reviews
  const reviews = [
    {
      name: "Aarav Mehta",
      comment: "The plants arrived fresh and healthy. Really improved my room vibe!",
      rating: 5,
    },
    {
      name: "Neha Sharma",
      comment: "Beautiful collection and fast delivery. Highly recommended!",
      rating: 4,
    },
    {
      name: "Rohan Verma",
      comment: "Great quality plants at good prices. Packaging was perfect.",
      rating: 5,
    },
  ];

  return (
    <main className="relative bg-black overflow-hidden min-h-screen">

      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] sm:w-[700px] h-[500px] sm:h-[700px] bg-green-500/10 blur-[180px] rounded-full"></div>

      <div className="relative z-10">

        <Navbar />
        <Hero />

        {/* TRENDING */}
        <section className="px-6 py-16 lg:py-24">
          <div className="max-w-7xl mx-auto">

            <SectionTitle subtitle="OUR PLANTS" title="Trending Plants" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">

              {plants.map((plant, index) => (
                <PlantCard key={index} {...plant} />
              ))}

            </div>

          </div>
        </section>

        {/* TOP SELLING */}
        <section className="px-6 py-16 lg:py-24">
          <div className="max-w-7xl mx-auto">

            <h2 className="text-3xl sm:text-5xl font-bold mb-10">
              Top Selling Plants
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

              {topPlants.map((plant, index) => (
                <PlantCard key={index} {...plant} />
              ))}

            </div>

          </div>
        </section>

        {/* REVIEWS */}
        <section className="px-6 py-16 lg:py-24">
          <div className="max-w-7xl mx-auto">

            <h2 className="text-3xl sm:text-5xl font-bold mb-10">
              Customer Reviews
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

              {reviews.map((review, index) => (
                <div
                  key={index}
                  className="bg-zinc-900 border border-zinc-800 p-6 rounded-[24px]"
                >

                  <div className="text-green-400 mb-4">
                    {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}
                  </div>

                  <p className="text-gray-300 mb-6 leading-7">
                    {review.comment}
                  </p>

                  <h4 className="text-white font-semibold">
                    {review.name}
                  </h4>

                </div>
              ))}

            </div>

          </div>
        </section>

        {/* FOOTER */}
        <footer className="px-6 py-16 border-t border-zinc-800">

          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

            {/* Brand */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Plantify</h2>
              <p className="text-gray-400 leading-7">
                Beautiful plants for your home and workspace. Bringing nature closer to you.
              </p>
            </div>

            {/* Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Home</li>
                <li>Plants</li>
                <li>New Arrivals</li>
                <li>Contact</li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full p-3 rounded-lg bg-zinc-900 border border-zinc-700 mb-3"
              />
              <button className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold py-3 rounded-lg">
                Subscribe
              </button>
            </div>

          </div>

          <p className="text-center text-gray-500 mt-10 text-sm">
            © 2026 Plantify. All rights reserved.
          </p>

        </footer>

      </div>
    </main>
  );
}