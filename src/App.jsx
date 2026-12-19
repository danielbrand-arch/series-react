import { platform, series } from "./data/series.js";
import Header from "./components/Header.jsx";
import SeriesList from "./components/SeriesList.jsx";
import { useState } from "react";

function App() {

  // Button Functions
const [onlyAvailable, setOnlyAvailable] = useState(false);
const [byYear, setByYear] = useState(false);

function handleAvaiable() {
    setOnlyAvailable(!onlyAvailable);
  }
  function handleByYear() {
    setByYear(!byYear);
  }

// Available Series Filtering
 let visibleSeries = onlyAvailable
    ? series.filter((s) => !s.ended)
    : series;

if (byYear) {
    visibleSeries = [...visibleSeries].sort((a, b) => a.startYear - b.startYear);
  }


  

// Main Page
  return(
  <> 
 <Header platform = {platform} count = {series.length} />

 
<main class="page">
  <h2 class="page__title">הסדרות {visibleSeries.length}</h2>

<div class="toolbar">
  <button onClick={handleAvaiable} class={onlyAvailable ? "btn btn--active" : "btn"}>רק סדרות משודרות</button>
  <button onClick={handleByYear} class={byYear ? "btn btn--active" : "btn"}>מיון לפי שנה</button>
</div>

<SeriesList series ={visibleSeries}/>
</main>

 </>
  );
}

export default App;