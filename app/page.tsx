import Cta from "./components/Cta";
import Cta2 from "./components/Cta2";
import Header from "./components/Header";
import HomePage from "./components/Home";
import Team from "./components/Team";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center bg-white font-sans font-black">
      
      {/* <Header/> */}
      <HomePage/>
      <Cta2/>
      <Team/>
      <Cta/>

    </div>
  );
}
