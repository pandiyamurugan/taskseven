import React from "react";
import Navbar from "./Navbar";
import Home from "./Home";
import Content from "./Content";
import Footer from "./Footer";
import Aboutas from "./Aboutus"
import Contact from "./Contact";

function App() {
  return (
    <>
      <Navbar />
      <section id="home">
        <Home />
      </section>
       <section id="content">
      <Content />
      </section>
       <section id="aboutas">
      <Aboutas/>
      </section>
       <section id="contact">
      <Contact/>
      </section>
      <Footer />
    </>
  );
}

export default App;
