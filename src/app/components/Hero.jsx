import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative px-6 pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden">

      {/* Glow Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[280px] sm:w-[400px] h-[280px] sm:h-[400px] bg-green-500/10 blur-[160px] rounded-full"></div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* LEFT CONTENT */}
        <div>

          <p className="text-green-400 tracking-[0.4em] text-sm mb-6">
            PLANT COLLECTION
          </p>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] mb-8">

            Bring Nature
            <br />
            Into Your Home

          </h1>

          <p className="text-gray-400 text-base sm:text-lg leading-7 sm:leading-8 max-w-xl mb-10">

            Discover beautiful plants that make your
            space healthier, fresher, and more aesthetic.

          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5">

            <button className="bg-green-500 hover:bg-green-600 active:scale-95 transition duration-300 text-black font-semibold px-8 py-4 rounded-full">

              Shop Now

            </button>

            <button className="border border-zinc-700 hover:border-green-400 active:scale-95 transition duration-300 px-8 py-4 rounded-full">

              Explore

            </button>

          </div>

        </div>

        {/* RIGHT CONTENT */}
        <div className="relative flex justify-center">

          {/* Glow */}
          <div className="absolute w-[280px] sm:w-[400px] h-[280px] sm:h-[400px] bg-green-500/20 blur-[140px] rounded-full"></div>

          {/* Image Card */}
          <div className="relative w-[300px] sm:w-[340px] h-[480px] sm:h-[540px] rounded-[50px] border border-zinc-800 bg-zinc-900 overflow-hidden shadow-2xl">

            <Image
              src="/images/hero-plant.png"
              alt="Plant"
              fill
              priority
              className="object-contain p-6 sm:p-8"
            />

          </div>

        </div>

      </div>

    </section>
  );
}