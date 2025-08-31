import React from "react";
import Bannar from './components/Bannar';
import Candidate from './components/Candidate';
import Sponsor from './components/Sponsor';
import Support from './components/Support';
import Vote from './components/Vote';
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      <Bannar />
      <Candidate />
      <Support />
      <Vote />
      <Sponsor />
      <Footer />
    </div>
  );
};

export default App;
