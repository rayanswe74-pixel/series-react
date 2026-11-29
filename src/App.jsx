
import { platform, series } from "./data/series.js";
import Header from "./components/Header.jsx";
function App() {
  return(
  <dev>
    <h1>SeriesHub</h1>
   <Header platform={platform} count={series}/>
   </dev>
  );
}

export default App;
