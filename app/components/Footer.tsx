export default function Footer() {
  return (
    <footer className="py-12 px-8 bg-gray-100">
      <div className="max-w-screen-2xl mx-auto flex justify-between">
        <div>
          <h2 className="font-bold">THE ARCHIVE</h2>
          <p className="text-sm text-gray-500">
            © 2024 THE ARCHIVE
          </p>
        </div>

        <div className="space-x-6 text-sm text-gray-500">
          <a>Privacy</a>
          <a>Terms</a>
          <a>Contact</a>
        </div>
      </div>
    </footer>
  );
}