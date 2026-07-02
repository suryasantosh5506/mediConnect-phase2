import React, { useContext } from "react";

import AuthContext from "../../../Contexts/AuthContext/AuthContext";

import Hero from "./../../../Components/Hero/Hero";
import About from "./../../../Components/About/About";
import Services from "./../../../Components/Services/Services";
import CallToAction from "./../../../Components/CallToAction/CallToAction";
import TeamMates from "./../../../Components/TeamMates/TeamMates ";

const Home = () => {
  return (
    <>
      <Hero />

      <About />

      <Services />

      <TeamMates />

      <CallToAction />
    </>
  );
};

export default Home;
