import Cta from "./components/Cta";
import Cta2 from "./components/Cta2";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HomePage from "./components/Home";
import FAQ from "./components/FAQ";
import News from "./components/News";
import Services from "./components/Services";
import Team from "./components/Team";
import Testimonials from "./components/Testimonials";

export default function Home() {
  return (
    <div className="flex relative flex-col items-center justify-center bg-white font-sans font-black">
      
      <Header/>
      <FAQ/>
      <HomePage/>
      <Cta2/>
      <News/>
      <Services/>
      <Team/>
      <Cta/>
      <Testimonials/>
      <Footer/>

    </div>
  );
}
