import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";

const products = [
  {
    title: "Sculptural Ceramic Vase",
    category: "Living",
    price: "$145",
    image: "https://via.placeholder.com/400",
  },
  {
    title: "Linen Weave Throw",
    category: "Textiles",
    price: "$180",
    image: "https://via.placeholder.com/400",
  },
];

export default function Home() {
  return (
    <main className="bg-white text-black">
      <Header />

      <section className="px-8 md:px-16 py-20">
        <h1 className="text-5xl font-bold mb-6">
          Curated essentials for modern minimalist
        </h1>
        <p className="text-gray-500 max-w-xl">
          Simple and clean product selection
        </p>
      </section>

      <section className="px-8 md:px-16 grid grid-cols-1 md:grid-cols-3 gap-10">
        {products.map((p, i) => (
          <ProductCard key={i} {...p} />
        ))}
      </section>

      <Footer />
    </main>
  );
}