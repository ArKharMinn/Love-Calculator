import React, { useState } from "react";

const LoveGame = () => {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [result, setResult] = useState("");
  const [hearts, setHearts] = useState([]);

  const calculateLove = () => {
    if (!name1 || !name2) return;

    const loveScore = Math.floor(Math.random() * 101);
    setResult(`${name1} ❤️ ${name2} = ${loveScore}% compatible!`);

    const newHearts = Array.from({ length: 15 }, (_, i) => ({
      id: i + Date.now(),
      left: Math.random() * 90 + "%",
      duration: Math.random() * 2 + 2 + "s",
      size: Math.random() * 6 + 4 + "rem",
    }));
    setHearts(newHearts);
  };

  const resetGame = () => {
    setName1("");
    setName2("");
    setResult("");
    setHearts([]);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-50 relative overflow-hidden">
      <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md text-center relative z-10">
        <h1 className="text-3xl font-bold text-pink-500 mb-6">
          💖 Love Calculator 💖
        </h1>

        <input
          type="text"
          placeholder="Your Name"
          value={name1}
          onChange={(e) => setName1(e.target.value)}
          className="w-full p-3 mb-4 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300"
        />
        <input
          type="text"
          placeholder="Partner Name"
          value={name2}
          onChange={(e) => setName2(e.target.value)}
          className="w-full p-3 mb-6 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300"
        />

        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={calculateLove}
            className="bg-pink-500 text-white px-6 py-2 rounded-xl font-bold hover:bg-pink-600 transition"
          >
            Calculate 💘
          </button>
          <button
            onClick={resetGame}
            className="bg-gray-300 text-gray-700 px-6 py-2 rounded-xl font-bold hover:bg-gray-400 transition"
          >
            Reset 🔄
          </button>
        </div>

        {result && (
          <p className="text-xl font-semibold text-pink-700">{result}</p>
        )}
      </div>

      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="absolute text-pink-500 animate-float"
          style={{
            left: heart.left,
            fontSize: heart.size,
            animationDuration: heart.duration,
          }}
        >
          ❤️
        </span>
      ))}

      <style>{`
        @keyframes float {
          0% { transform: translateY(0) scale(1); opacity: 1; }
          100% { transform: translateY(-400px) scale(1.3); opacity: 0; }
        }
        .animate-float {
          animation-name: float;
          animation-timing-function: ease-out;
          animation-iteration-count: 1;
        }
      `}</style>
    </div>
  );
};

export default LoveGame;
