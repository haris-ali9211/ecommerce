import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const getProducts = async () => {
        try {
            const res = await axios.get(
                cat
                    ? `http://localhost:5000/api/products?category=${cat}`
                    : "http://localhost:5000/api/products"
            );
            setProducts(res.data);
            console.log("===>", res.data)
        } catch (err) { }
    };
    getProducts();
}, [cat]);

  return (
    <>

    </>
  )
}

export default App
