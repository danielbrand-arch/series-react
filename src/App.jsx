import { platform, series } from "./data/series.js";
import Header from "./components/Header.jsx";
import SeriesList from "./components/SeriesList.jsx";


function App() {
  return(
  <> 
 <Header platform = {platform} count = {series.length} />

 
<main class="page">
  <h2 class="page__title">הסדרות {series.length}</h2>

<SeriesList series ={series}/>
</main>

 </>
  );
}




export default App;