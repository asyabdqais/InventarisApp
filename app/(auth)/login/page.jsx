import Link from "next/link";

function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-200">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h1 className="text-2xl font-bold mb-4 text-center text-blue-600">
          Login Toko Asyajj Abdul Qais
        </h1>

        <form className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Username
            </label>
            <input type="text" required className="w-full border p-2 rounded focus:outline-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input type="password" required className="w-full border p-2 rounded focus:outline-blue-500" />
          </div>
          <Link href="/" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 text-center font-medium">
            Masuk Ke Dashboard
          </Link>
        </form>
      </div>
    </main>
    
  );
}

export default LoginPage;
