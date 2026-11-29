import { useState } from "react";

import { platform, series } from "./data/series.js";

import Header from "./components/Header.jsx";
import SeriesList from "./components/SeriesList.jsx";

function App() {
  const [onlyRunning, setOnlyRunning] = useState(false);
  const [sortByYear, setSortByYear] = useState(false);
  const [savedSeries, setSavedSeries] = useState([]);

  const toggleSaved = (id) => {
    if (savedSeries.includes(id)) {
      setSavedSeries(savedSeries.filter((savedId) => savedId !== id));
    } else {
      setSavedSeries([...savedSeries, id]);
    }
  };

  let displayedSeries = [...series];

  if (onlyRunning) {
    displayedSeries = displayedSeries.filter(
      (item) => item.ended === false
    );
  }

  if (sortByYear) {
    displayedSeries.sort((a, b) => a.startYear - b.startYear);
  }

  return (
    <>
      <Header
        platform={platform}
        count={series.length}
        savedCount={savedSeries.length}
      />

      <main className="page">
        <div className="toolbar">
          <button
            className="btn"
            onClick={() => setOnlyRunning(!onlyRunning)}
          >
            {onlyRunning ? "כל הסדרות" : "רק סדרות משודרות"}
          </button>

          <button
            className="btn"
            onClick={() => setSortByYear(!sortByYear)}
          >
            {sortByYear ? "ביטול מיון לפי שנה" : "מיון לפי שנה"}
          </button>
        </div>

        <h2>הסדרות ({displayedSeries.length})</h2>

        <SeriesList
          series={displayedSeries}
          savedSeries={savedSeries}
          onToggleSaved={toggleSaved}
        />
      </main>
    </>
  );
}

export default App;