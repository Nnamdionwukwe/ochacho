import React, { useState, useEffect } from "react";

// Define the fetch function internally or import it
async function fetchProducts() {
  // Use a relative path if both frontend and backend are hosted on the same domain in production
  // For local development, use the full localhost URL:
  const API_URL = "http://localhost:8000/products";

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const products = await response.json();
    return products;
  } catch (error) {
    console.error("Could not fetch products:", error);
    throw error;
  }
}

const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Define an async function inside useEffect to handle the promise
    const getProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    getProducts();
  }, []); // The empty dependency array ensures this runs only once when the component mounts

  if (loading) {
    return <div>Loading products...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (products.length === 0) {
    return <div>No products found. Check your backend server.</div>;
  }

  return (
    <div>
      <h1>Product List</h1>
      <ul>
        {products.map((product) => (
          // Assuming each product has a unique 'id' and a 'name' property
          <li key={product.id}>
            <img src={product.images} alt={product.name} width="100" />
            {product.name} - ${product.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
