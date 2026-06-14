"use client";

import { useState } from "react";

export default function Home() {
  const [contador, setContador] = useState(0);

  return (
    <div className="container">
      <h1>Contador</h1>

      <h2>{contador}</h2>

      <button onClick={() => setContador(contador + 1)}>
        +
      </button>

      <button onClick={() => setContador(contador - 1)}>
        -
      </button>

      <button onClick={() => setContador(0)}>
        Zerar
      </button>
    </div>
  );
}