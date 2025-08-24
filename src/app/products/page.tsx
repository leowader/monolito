async function getProducts() {
    const res = await fetch("http://localhost:3000/api/products", {
      cache: "no-store", // evita cachear (opcional, depende de tu caso)
    });
    return res.json();
  }
  
  export default async function ProductsPage() {
    const products = await getProducts();
  
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            Productos (desde API)
          </h1>
  
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p: any) => (
              <li
                key={p.id}
                className="p-4 bg-white rounded-2xl shadow hover:shadow-md transition"
              >
                <h2 className="text-lg font-semibold text-gray-700">{p.name}</h2>
                <p className="text-gray-500 mt-1">${p.price}</p>
                <button className="mt-3 w-full py-2 px-4 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 transition">
                  Ver detalle
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }
  