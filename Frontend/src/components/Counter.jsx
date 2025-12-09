import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/counter";

export default function Counter() {
  const [value, setValue] = useState(0);

  const getCounter = async () => {
    const res = await axios.get(API);
    setValue(res.data.value);
  };

  const increment = async () => {
    const res = await axios.post(`${API}/increment`);
    setValue(res.data.value);
  };

  const decrement = async () => {
    const res = await axios.post(`${API}/decrement`);
    setValue(res.data.value);
  };

  useEffect(() => {
    getCounter();
  }, []);

  return (
    <div style={{ textAlign: "center", padding: 50 }}>
      <h1>MERN Counter App</h1>
      <h2>{value}</h2>
      <button onClick={increment}>Increment</button>
      <button style={{ marginLeft: 10 }} onClick={decrement}>Decrement</button>
    </div>
  );
}
