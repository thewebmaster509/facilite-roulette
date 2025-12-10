import React from "react";

interface Result {
  number: number;
  color: "red" | "black";
}

const LatestResults: React.FC = () => {
  // Séquence exacte tirée de l'image (9, 36, 9, 2, 9, 30, 31, 24, 26, 32)
  const results: Result[] = [
    { number: 9, color: "red" },
    { number: 36, color: "red" },
    { number: 9, color: "red" },
    { number: 2, color: "black" },
    { number: 9, color: "red" },
    { number: 30, color: "red" },
    { number: 31, color: "black" },
    { number: 24, color: "black" },
    { number: 26, color: "black" },
    { number: 32, color: "red" },
  ];

  return (
    // Conteneur parent demandé : flex-[10] bg-[#13539b]
    // Ajout de 'flex items-center justify-center' pour centrer le composant interne
    <div className="flex flex-[10] items-center justify-center bg-[#259599] p-2">
      {/* Barre "LATEST RESULTS" */}
      <div className="flex h-12 w-full max-w-[900px] items-center justify-between overflow-hidden bg-[#104d52] pr-4 pl-4 shadow-sm">
        {/* Label Texte */}
        <div className="mr-4 text-xl font-medium tracking-tight whitespace-nowrap text-white uppercase">
          LATEST RESULTS
        </div>

        {/* Liste des résultats (espacement entre les cases) */}
        <div className="flex h-full items-center space-x-2 pr-2">
          {results.map((res, index) => (
            <div
              key={`${res.number}-${index}`}
              className={`flex h-8 min-w-[44px] items-center justify-center text-lg font-bold text-white ${res.color === "red" ? "bg-[#c93030]" : "bg-[#222222]"} `}
            >
              {res.number}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LatestResults;
