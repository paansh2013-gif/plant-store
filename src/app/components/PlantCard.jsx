import Image from "next/image";

export default function PlantCard({ title, price, image }) {
  return (
    <div className="group bg-zinc-900 border border-zinc-800 rounded-[28px] overflow-hidden hover:border-green-500 transition-all duration-300 hover:-translate-y-2 shadow-lg hover:shadow-green-500/10">

      {/* IMAGE SECTION */}
      <div className="relative h-64 sm:h-72 bg-black overflow-hidden flex items-center justify-center">

        <Image
          src={image}
          alt={title}
          width={300}
          height={300}
          className="object-contain p-6 group-hover:scale-105 transition duration-500"
        />

      </div>

      {/* CONTENT */}
      <div className="p-5 sm:p-6">

        <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3">
          {title}
        </h3>

        <div className="flex items-center justify-between">

          <p className="text-green-400 text-lg sm:text-xl font-bold">
            ₹ {price}
          </p>

          <button className="bg-green-500 hover:bg-green-600 active:scale-95 transition duration-300 text-black px-5 py-2 rounded-full font-medium">

            Buy

          </button>

        </div>

      </div>

    </div>
  );
}