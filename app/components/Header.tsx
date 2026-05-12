export default function Header() {
  return (
    <header className="sticky top-0 w-full z-50 bg-white/80 backdrop-blur-lg">
      <div className="flex justify-between items-center px-8 md:px-16 py-6 max-w-screen-2xl mx-auto">
        <div className="text-2xl font-bold tracking-tighter">
          THE ARCHIVE
        </div>

        <nav className="hidden md:flex space-x-10">
          <a className="font-medium border-b-2 border-blue-900 pb-1">
            Shop
          </a>
          <a className="text-gray-500">Collections</a>
          <a className="text-gray-500">Journal</a>
          <a className="text-gray-500">About</a>
        </nav>

        <div className="flex space-x-6">
          <span>🛍️</span>
          <span>👤</span>
        </div>
      </div>
    </header>
  );
}