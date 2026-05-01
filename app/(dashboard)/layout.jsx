import Link from "next/link";

function DashboardLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <div className="max-w-xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">TOKO ANTEK ANTEK ASYNC</h1>
          <nav className="space-x-4">
            <Link href="/" className="hover:text-gray-300 font-medium">
              Dashboard
            </Link>
            <Link href="/products" className="hover:text-gray-300 font-medium">
              Products
            </Link>
            <Link href="/logout" className="hover:text-gray-300 font-medium">
              Logout
            </Link>
          </nav>
        </div>
      </header>
      <main className="grow p-8 max-w-5-xl mx-auto w-full ">{children}</main>
      <footer className="bg-gray-800 text-white p-4 mt-auto text-center">
        <p>
          &copy; {new Date().getFullYear()} TOKO ANTEK ANTEK ASYNC. All rights
          reserved.
        </p>
      </footer>
    </div>
  );
}

export default DashboardLayout;
