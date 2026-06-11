import Cta from "./components/Cta";
import Cta2 from "./components/Cta2";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HomePage from "./components/Home";
import News from "./components/News";
import Services from "./components/Services";
import Team from "./components/Team";

export default function Home() {
  return (
    <div className="flex relative flex-col items-center justify-center bg-white font-sans font-black">
      
      {/* <Header/> */}
      <HomePage/>
      <Cta2/>
      <News/>
      <Services/>
      <Team/>
      <Cta/>
      <Footer/>

    </div>
  );
}
