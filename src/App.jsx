import "./styles/variables.css";
import "./styles/global.css";

import Navbar from "./components/Navbar";
import Pages from "./pages/Home";

function App() {
  return (
    <>
      <Navbar />
      <Pages />
    </>
  );
}

export default App;
