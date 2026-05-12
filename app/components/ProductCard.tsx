type Product = {
  title: string;
  category: string;
  price: string;
  image: string;
};

export default function ProductCard({
  title,
  category,
  price,
  image,
}: Product) {
  return (
    <div className="group cursor-pointer">
      <div className="aspect-[4/5] bg-gray-100 rounded-lg overflow-hidden mb-6">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition"
        />
      </div>

      <div className="flex justify-between">
        <div>
          <p className="text-xs opacity-50">{category}</p>
          <h2 className="text-lg">{title}</h2>
          <p className="text-blue-900 font-bold">{price}</p>
        </div>

        <button className="bg-blue-900 text-white p-3 rounded-full">
          +
        </button>
      </div>
    </div>
  );
}