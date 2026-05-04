import { getAllProducts, getProductCount, deleteProduct } from "@/lib/products/actions";
import { redirect } from "next/navigation";
import DeleteModal from "./components/DeleteModal";

export default async function Home({ searchParams }) {
  // Ambil data URL
  const sp = await searchParams;

  const search = sp?.search || "";
  const currentPage = Number(sp?.page) || 1;
  const limit = 3;

  const [products, totalProducts] = await Promise.all([
    getAllProducts(search, currentPage, limit),
    getProductCount(search),
  ]);

  const totalPages = Math.ceil(totalProducts / limit);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Daftar Produk</h2>
        <a
          href="/products/tambah"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          + Tambah Produk
        </a>
        
        {/* Fitur search terintegrasi tanpa perlu file Search.jsx baru */}
        <form method="GET" action="/products" className="flex">
          <input
            type="text"
            name="search"
            placeholder="Cari produk..."
            defaultValue={search}
            className="border p-2 rounded-l focus:outline-blue-500 w-64"
          />
          <button type="submit" className="bg-gray-200 px-4 py-2 rounded-r hover:bg-gray-300">
            Cari
          </button>
        </form>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-lg overflow-hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-linear-to-r from-blue-600 to-blue-700 text-white">
              <th className="text-left p-4 font-semibold">ID</th>
              <th className="text-left p-4 font-semibold">Nama</th>
              <th className="text-right p-4 font-semibold">Harga</th>
              <th className="text-center p-4 font-semibold">Stok</th>
              <th className="text-center p-4 font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <tr
                key={product.id}
                className={`border-b transition-colors duration-200 ${
                  index % 2 === 0 ? "bg-gray-50" : "bg-white"
                } hover:bg-gray-100`}
              >
                <td className="p-4 text-gray-700 font-medium">{product.id}</td>
                <td className="p-4 text-gray-700">{product.name}</td>
                <td className="p-4 text-green-600 font-semibold text-right">
                  Rp{" "}
                  {Number(product.price).toLocaleString("id-ID", {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                  })}
                </td>
                <td className="p-4 text-center">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      product.stock > 0
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {product.stock}
                  </span>
                </td>
                <td className="p-4 text-center">
                  <a
                    href={`/products/edit/${product.id}`}
                    className="inline-block bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600 transition-colors duration-200 text-sm font-medium"
                  >
                    Edit
                  </a>
                  <DeleteModal
                    productId={product.id}
                    productName={product.name}
                    deleteAction={deleteProductAction.bind(null, product.id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {/* Komponen Pagination Sederhana */}
        <div className="mt-6 flex justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <a
              key={p}
              href={`?search=${search}&page=${p}`}
              className={`px-4 py-2 rounded border transition-colors ${
                p === currentPage
                  ? "bg-blue-600 text-white"
                  : "bg-white text-blue-600 hover:bg-blue-100"
              }`}
            >
              {p}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

// Server Action untuk menghapus produk
async function deleteProductAction(productId) {
  "use server";

  try {
    const deletedId = await deleteProduct(productId);
    if (!deletedId) {
      throw new Error("Produk tidak ditemukan");
    }
  } catch (error) {
    console.error("Error deleting product:", error);
    throw new Error("Gagal menghapus produk");
  }
  redirect("/products");
}
