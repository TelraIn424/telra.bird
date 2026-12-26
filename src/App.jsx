import "./styles/variables.css";
import "./styles/global.css";

import Navbar from "./components/Navbar";
import Pages from "./pages/Home";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <div id="changeWidthOfUhh">
        <Navbar />
        <Pages />
      </div>
      <Footer />
    </>
  );
}

export default App;
