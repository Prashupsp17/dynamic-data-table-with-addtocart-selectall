import "./styles.css";
import { useState, useEffect, Suspense, lazy } from "react";
import DataTable from "./DataTable";
const CartDetails = lazy(() => import("./CartDetails"));

export default function App() {
  const API = `https://dummyjson.com/products?limit=10&`;

  const [products, setProducts] = useState([]);
  const [copyProducts, setCopyProducts] = useState([]);

  const [addToCart, setAddToCart] = useState([]);
  const [search, setSearch] = useState();
  console.log(search);

  const fetchData = async () => {
    try {
      const res = await fetch(API);

      if (!res.ok) {
        throw new Error(`res status ${res.status}`);
      }

      const data = await res.json();
      setProducts(data.products);
      setCopyProducts(data.products);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    let timeout;
    if (search) {
      timeout = setTimeout(() => {
        handleSearch(search);
      }, 3000);
    }

    return () => {
      clearTimeout(timeout);
    };
  }, [search]);

  const columns = [
    {
      id: 1,
      colName: "Product Id",
      accessor: "id",
    },
    {
      id: 2,
      colName: "Title",
      accessor: "title",
    },
    {
      id: 3,
      colName: "Image",
      accessor: "thumbnail",
      type: "image",
    },
    {
      id: 4,
      colName: "Price",
      accessor: "price",
    },
    {
      id: 5,
      colName: "Stock",
      accessor: "stock",
    },
  ];

  const handleSearch = (value) => {
    console.log("API Cal");
    const filteredData = products.filter(
      (item, i) =>
        item.title.toLowerCase().includes(value.trim().toLowerCase()) ||
        item.id.toString().includes(value.trim()) ||
        item.price.toString().includes(value.trim())
    );
    setCopyProducts(filteredData);
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setAddToCart(products);
      localStorage.setItem("cart", JSON.stringify(products));
    } else {
      setAddToCart([]);
      localStorage.removeItem("cart");
    }
  };

  const handleCheckboxes = (value, checked) => {
    if (checked) {
      const checkedValues = [...addToCart, value];
      setAddToCart(checkedValues);
      localStorage.setItem("cart", JSON.stringify(checkedValues));
    } else {
      const filteredData = addToCart.filter((item, i) => item.id !== id);
      setAddToCart(filteredData);
      localStorage.setItem("cart", JSON.stringify(filteredData));
    }
  };

  return (
    <div className="App">
      <h1>Data Table / Add to cart functionlaity</h1>
      <DataTable
        search={search}
        setSearch={setSearch}
        handleSearch={handleSearch}
        columns={columns}
        data={copyProducts}
        handleCheckboxes={handleCheckboxes}
        addToCart={addToCart}
        handleSelectAll={handleSelectAll}
      />
      <CartDetails />
    </div>
  );
}
