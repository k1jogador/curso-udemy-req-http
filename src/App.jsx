import "./App.css";
import { useState, useEffect } from "react";
import { useFetch } from "./hooks/useFetch";

function App() {
  const urlBase = "http://localhost:3000/products";

  const [products, setProducts] = useState([]);

  const { data: items } = useFetch(urlBase);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  // Resgatando dados

  //useEffect(() => {
  //  async function fetchData() {
  //    const res = await fetch(urlBase);
  //    const data = await res.json();
  //    setProducts(data);
  //  }
  //
  //  fetchData();
  //}, []);

  // Add Produtos

  const handleSubmit = async (event) => {
    event.preventDefault();

    const product = {
      name,
      price,
    };

    const res = await fetch(urlBase, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    });

    // Carregamento dinamico
    const addedProduct = await res.json();

    setProducts((prevProduct) => [...prevProduct, addedProduct]);

    setName("");
    setPrice("");
  };

  // Carregamento dinamico

  return (
    <>
      <div>
        <h1>Lista de Produtos</h1>
        <ul>
          {items &&
            items.map((product, index) => (
              <li key={index}>
                {product.name} - R$ {product.price}
              </li>
            ))}
        </ul>
      </div>

      <div className="add-product">
        <form onSubmit={handleSubmit}>
          <label>
            Nome:
            <input
              type="text"
              value={name}
              name="name"
              onChange={(event) => setName(event.target.value)}
            />
          </label>
          <label>
            Price:
            <input
              type="number"
              value={price}
              name="price"
              onChange={(event) => setPrice(event.target.value)}
            />
          </label>
          <input type="submit" value="Criar Produto" />
        </form>
      </div>
    </>
  );
}

export default App;
