
import './App.css'
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Services from "./components/Services/Services";
import SpecializedServices from "./components/SpecializedServices/SpecializedServices";
import CompaniesWorkedWith from "./components/CompaniesWorkedWith/CompaniesWorkedWith";
import Footer from "./components/Footer/Footer";

function App() {
  

  return (
    <>
     <Navbar/>
     <Hero/>
     <About/>
     <Services/>
     <SpecializedServices/>
     <CompaniesWorkedWith/>
     <Footer/>
    </>
  )
}

export default App
