import Footer from "./components/Footer";
import Navigation from "./components/Navigation";
import Preloader from "./components/Preloader";
import Home from "./pages/Home/Home";

const App = () => {


  
  return (
    <div className=" bg-white">
      <Preloader/>
      <Navigation />
      <Home />
      <Footer />
    </div>
  );
};

export default App;
