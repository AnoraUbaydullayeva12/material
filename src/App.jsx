import React from "react";
import Navbar from "./components/Header/Navbar";
import Header from "./components/Header/Header";
import BlockOne from "./components/BlockOne";
import BlockTwo from "./components/BlockTwo";
import BlockThree from "./components/BlockThree";
import BlockFour from "./components/BlockFour";
import Footer from "./components/Footer/Footer";

const App = () => {
  return (
    <div>
      <Navbar />
      <Header />
      <BlockOne />
      <BlockTwo />
      <BlockThree />
      <BlockFour />
      <Footer />
    </div>
  );
};

export default App;
