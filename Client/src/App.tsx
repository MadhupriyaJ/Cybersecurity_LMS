// import React from "react";
// import SplitView from "./components/SplitView";
// import Header from "./components/Header";
// import KTComponent from "./metronic/core";
// import { useEffect } from "react";
// import KTLayout from "./metronic/app/layouts/demo1.js";
// export default function App() {
//   useEffect(() => {
//     KTComponent.init();
//     KTLayout.init();
//   }, []);
//   return (
//    <div className="flex flex-col w-screen h-screen">
//       <Header />
//       <main className="flex-1 pt-[70px]">
//          <SplitView />
//       </main>
//     </div>
//   );
// }
import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SplitView from "./components/SplitView";
import Header from "./components/Header";
import KTComponent from "./metronic/core";
import KTLayout from "./metronic/app/layouts/demo1.js";
import Home from "./components/pages/Home.jsx";
import ComputerBasicsForm from "./components/CRED/ComputerBasicsForm.jsx";

// Example other page


export default function App() {
  useEffect(() => {
    KTComponent.init();
    KTLayout.init();
  }, []);

  return (
    <Router>
      <div className="flex flex-col w-screen h-screen">
        <Header />
        <main className="flex-1 pt-[70px]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/split" element={<SplitView />} />
            <Route path="/cred" element={<ComputerBasicsForm />} />
            
          
          </Routes>
        </main>
      </div>
    </Router>
  );
}
