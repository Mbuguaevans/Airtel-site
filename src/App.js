import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// In App.js or index.js
import 'bootstrap-icons/font/bootstrap-icons.css';
import Navbar from "./Navbar";
import HeroCarousel, {Carousel} from "./HeroCarousel";
import Section1 from './Section1'
import section2 from "./Section2";
import Section2 from "./Section2";
import Section3 from "./Section3";


function App() {
  return (
    <div className="App">
      <Navbar/>
        <HeroCarousel/>
        <Section1/>
        <Section2/>
        <Section3/>
    </div>
  );
}

export default App;
