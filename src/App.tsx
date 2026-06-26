import "./App.css";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhereToBuy from "./components/WhereToBuy";
import AppBanner from "./components/AppBanner";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Hero />
      <Services />
      <WhereToBuy />
      <AppBanner />
      <Footer />
    </div>
  );
}

export default App;
