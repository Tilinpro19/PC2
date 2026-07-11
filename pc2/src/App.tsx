import { useState } from "react";
import ProductForm from "./components/ProductForm";
import type { Product } from "./types/product";

function App() {
  const [products, setProducts] = useState<Product[]>([]);

  const handleCreateProduct = (product: Product) => {
    const newProduct = {
      ...product,
      id: crypto.randomUUID(),
    };

    setProducts((prev) => [...prev, newProduct]);
  };

  return (
    <div>
      <h1>Crear producto</h1>

      <ProductForm onCreate={handleCreateProduct} />

      <h2>Productos creados</h2>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} - ${product.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
