"use client";

import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [number, setNumber] = useState("");
  const [prediction, setPrediction] = useState<number | null>(null);

  // Simple ML style prediction (square function)
  const handlePredict = () => {
    const num = parseFloat(number);
    if (!isNaN(num)) {
      setPrediction(num * num);
    }
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-50">
      <h1 className="text-3xl font-bold mb-6">Machine Learning Demo</h1>

      <Image
        src="https://images.unsplash.com/photo-1677442136019-21780ecad995"
        alt="Machine Learning"
        width={500}
        height={300}
        className="rounded-xl shadow-md mb-6"
      />

      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md">
        <label className="block mb-2 font-medium">
          Enter a number to predict its square:
        </label>
        <input
          type="number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          className="w-full p-2 border rounded-md mb-4"
          placeholder="Type a number..."
        />
        <button
          onClick={handlePredict}
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Predict
        </button>

        {prediction !== null && (
          <p className="mt-4 text-lg">
            ✅ Predicted Result: <span className="font-bold">{prediction}</span>
          </p>
        )}
      </div>
    </main>
  );
}
