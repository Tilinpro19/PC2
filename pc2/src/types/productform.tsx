import { useState } from "react";
import type { Product } from "./product";

interface ProductFormProps {
  onCreate: (product: Product) => void;
}

export default function ProductForm({ onCreate }: ProductFormProps) {
  const [form, setForm] = useState<Product>({
    name: "",
    description: "",
    price: 0,
    stock: 0,
    category: "",
    image: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "price" || name === "stock" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onCreate(form);

    setForm({
      name: "",
      description: "",
      price: 0,
      stock: 0,
      category: "",
      image: "",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Nombre"
        value={form.name}
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Descripción"
        value={form.description}
        onChange={handleChange}
      />

      <input
        name="price"
        type="number"
        placeholder="Precio"
        value={form.price}
        onChange={handleChange}
      />

      <input
        name="stock"
        type="number"
        placeholder="Stock"
        value={form.stock}
        onChange={handleChange}
      />

      <input
        name="category"
        placeholder="Categoría"
        value={form.category}
        onChange={handleChange}
      />

      <input
        name="image"
        placeholder="URL de imagen"
        value={form.image}
        onChange={handleChange}
      />

      <button type="submit">Crear producto</button>
    </form>
  );
}
