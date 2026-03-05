import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-pink-50">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 bg-white shadow-md">
        <h1 className="text-2xl font-bold text-pink-600">
          GlowCare
        </h1>
        <Link
          href="/login"
          className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600"
        >
          Нэвтрэх
        </Link>
      </nav>

      {/* Hero Section */}
      <div className="text-center mt-20 px-6">
        <h2 className="text-4xl font-bold text-gray-800">
          Эрүүл, гялалзсан арьс эндээс эхэлнэ ✨
        </h2>
        <p className="mt-4 text-gray-600">
          Манай бүтээгдэхүүнүүд нь таны арьсыг гэрэлтүүлж, хамгаалж, эрүүл болгоно. 
          Арьсандаа тохирсон бүтээгдэхүүнүүдээр эрүүл арьсыг бүтээгээрэй!
        </p>
      </div>

      {/* Product Section */}
      <div className="grid md:grid-cols-3 gap-6 p-10">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <Image
            src="/images/gmcleanser.jpg"
            alt="Cleanser"
            width={300}
            height={300}
            className="rounded-lg"
          />
          <h3 className="text-xl font-semibold">Cleanser</h3>
          <p className="text-gray-500 mt-2">Gentle daily face wash</p>
          <p className="mt-3 font-bold text-pink-600">₮25,000</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <Image
            src="/images/345moisturizer.jpg"
            alt="Moisturizer"
            width={300}
            height={300}
            className="rounded-lg"
          />
          <h3 className="text-xl font-semibold">Moisturizer</h3>
          <p className="text-gray-500 mt-2">Hydrating cream</p>
          <p className="mt-3 font-bold text-pink-600">₮35,000</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <Image
            src="/images/isntreesunstick.jpg"
            alt="Sunscreen"
            width={300}
            height={300}
            className="rounded-lg"
          />
          <h3 className="text-xl font-semibold">Sunscreen</h3>
          <p className="text-gray-500 mt-2">SPF 50 protection</p>
          <p className="mt-3 font-bold text-pink-600">₮40,000</p>
        </div>
      </div>
    </div>
  );
}