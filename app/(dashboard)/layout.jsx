"use client";

import Link from "next/link";
import { handleLogout } from "@/lib/auth/action";

function DashboardLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Toko Maju Jaya IT</h1>
          <nav className="flex items-center gap-4">
            <Link href="/" className="hover:text-blue-200 font-medium">
              Beranda
            </Link>
            <Link href="/products" className="hover:text-blue-200 font-medium">
              Product
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="hover:text-blue-200 text-medium font-medium"
            >
              Logout
            </button>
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
