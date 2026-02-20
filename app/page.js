"use client";

import { useState } from "react";

/* ================= WORDS ================= */

const WORDS = [
  "SEARCH",
  "MODEL",
  "INFERENCE",
  "PUZZLE",
  "AGENT",
  "ZKML",
  "TEE",
  "OPEN",
  "GRADIENT"
];

/* GRID */

const GRID = [
  "SSMWORDKNUS",
  "EWSEARCHJJS",
  "TPSHBDSASOJ",
  "EFSGLOVEFJK",
  "NNUCRSEESRT",
  "JPSNKEPSENT",
  "ODLSCALLVEC",
  "YRSAKBRAXHY",
  "DTPSYXLXOEP",
  "SEEPUZZLESF",
].map(r => r.split(""));

export default function Page() {
  const [selected,setSelected]=useState([]);
  const [found,setFound]=useState([]);

  function toggle(r,c){
    const key=`${r}-${c}`;

    setSelected(prev =>
      prev.includes(key)
        ? prev.filter(k=>k!==key)
        : [...prev,key]
    );
  }

  function checkWord(){
    const word=selected.map(k=>{
      const [r,c]=k.split("-");
      return GRID[r][c];
    }).join("");

    if(WORDS.includes(word) && !found.includes(word)){
      setFound(f=>[...f,word]);
    }

    setSelected([]);
  }

  return(
    <main className="min-h-screen bg-[#f7f4ef] flex flex-col items-center px-4">

      {/* Header */}
      <div className="mt-6 text-center">
        <img src="/logo.png" className="w-14 mx-auto mb-2"/>
        <h1 className="tracking-[.35em] font-light text-sm sm:text-base">
          OPEN GRADIENT
        </h1>
        <p className="text-xs tracking-widest text-gray-500 mt-1">
          Sovereign AI Word Search
        </p>
      </div>

      {/* Layout */}
      <div className="mt-6 w-full max-w-4xl flex flex-col lg:flex-row gap-6 justify-center">

        {/* Grid */}
        <div className="grid grid-cols-10 gap-1 bg-white p-3 sm:p-5 rounded-xl shadow mx-auto">

          {GRID.map((row,r)=>
            row.map((l,c)=>{
              const key=`${r}-${c}`;
              const active=selected.includes(key);

              return(
                <div
                  key={key}
                  onClick={()=>toggle(r,c)}
                  className={`
                    aspect-square
                    w-8 sm:w-10 md:w-11
                    flex items-center justify-center
                    font-semibold select-none
                    cursor-pointer rounded-md
                    transition-all duration-150
                    ${active
                      ?"bg-yellow-300 scale-105"
                      :"bg-gray-100 hover:bg-gray-200"}
                  `}
                >
                  {l}
                </div>
              )
            })
          )}

        </div>

        {/* Word List */}
        <div className="bg-white p-5 rounded-xl shadow w-full lg:w-64">

          <h2 className="font-semibold mb-3 text-center lg:text-left">
            Find These
          </h2>

          <div className="grid grid-cols-3 lg:grid-cols-1 gap-2 text-center lg:text-left">
            {WORDS.map(w=>(
              <div
                key={w}
                className={`text-sm
                  ${found.includes(w)
                    ?"line-through text-green-600"
                    :"text-gray-700"}
                `}
              >
                {w}
              </div>
            ))}
          </div>

          <button
            onClick={checkWord}
            className="mt-4 w-full bg-black text-white py-3 rounded-lg active:scale-95 transition"
          >
            Check Selection
          </button>

        </div>

      </div>

      <div className="mt-8 text-xs tracking-widest text-gray-400 text-center">
        Built by Maharshi • OpenGradient
      </div>

    </main>
  );
}