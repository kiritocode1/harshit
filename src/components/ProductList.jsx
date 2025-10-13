import React, { useState, useEffect } from "react";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [sortOrder, setSortOrder] = useState("");

  useEffect(() => {
    fetch("/api/products") // your Node API endpoint
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const handleSortChange = (e) => {
    const order = e.target.value;
    setSortOrder(order);

    let sorted = [...products];
    if (order === "lowToHigh") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (order === "highToLow") {
      sorted.sort((a, b) => b.price - a.price);
    }
    setProducts(sorted);
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Products</h2>
        <select
          onChange={handleSortChange}
          className="border p-2 rounded"
          value={sortOrder}
        >
          <option value="">Sort by Price</option>
          <option value="lowToHigh">Low → High</option>
          <option value="highToLow">High → Low</option>
        </select>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {products.map((p) => (
          <div key={p._id} className="border p-4 rounded shadow">
            <h3 className="font-semibold">{p.name}</h3>
            <p className="text-gray-500">₹{p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
