import { useState } from "react";
import Navbar from "./component/Navbar";
import Hero from "./component/Hero";
import ArticleCard from "./component/Articlecard";
import MarineLife from "./component/MarineLife";
import Conservation from "./component/Conservation";
import Expeditions from "./component/Expeditions";
import AboutUs from "./component/AboutUs";
import Newsletter from "./component/Newsletetter";
import Footer from "./component/Footer";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Navbar />
      <Hero />
      <ArticleCard />
      <MarineLife />
      <Conservation />
      <Expeditions />
      <AboutUs />
      <Newsletter />
      <Footer />
    </>
  );
}

export default App;
