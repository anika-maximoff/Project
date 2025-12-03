import React from "react";
import Features from "../Components/Feature";

import Banner from "../Components/Banner";
import FunctionalFeaturesSection from "../Components/FunctionalFeature";
import FAQSection from "../Components/FAQ";
import SaleAssignment from "../Components/latesProduct";

const HomePage = () => {
  return (
    <div>
      <Banner></Banner>
   
      <Features></Features>

      {/* <FunctionalFeaturesSection></FunctionalFeaturesSection> */}
      <FAQSection></FAQSection>
    </div>
  );
};

export default HomePage;
