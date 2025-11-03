import Accueil from "./components/Accueil";
import Actualités from "./components/Actualités";
import Equipe from "./components/Equipe";

import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Services from "./components/Services";

function App() {
  return (
    <>
      <div className="p-8 md:px-[8%]">
        <Navbar />
        <Accueil />
        <Services />
        <Actualités />
        <Equipe />
      </div>
      <Footer />
      <div className=""></div>
    </>
  );
}

export default App;
