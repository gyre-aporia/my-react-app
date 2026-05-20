import { useState } from "react";
import Counter from "./Counter";
import UserCard from "./User";
import Product from "./Product";

function App() {
  const [counter, setCounter] = useState(0);
  const [smprice, setsmprice] = useState(0);

    const addProduct = (price) => {
        setCounter(counter + 1);
        setsmprice(smprice + price);
    };
  return (
    <div className="App">
      <Counter />
      <hr />
      <UserCard name="Ruslan" age={18} online={true} />
      <UserCard name="Martin" age={25} online={false} />
      <UserCard name="Josef" age={22} online={true} />
      <hr />
      <div>
        <h1>In the cart: {counter} products     | {smprice}</h1>
      </div>
      <Product name="Notebook" price={1200} onBuy={() => addProduct(1200)} />
      <Product name="Smartphone" price={800} onBuy={() => addProduct(800)} />
      <Product name="Headphones" price={150} onBuy={() => addProduct(150)} />
    </div>
  );
}

export default App;