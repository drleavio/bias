import React, { useContext } from "react";
import Config from "../pages/Config";
import UploadPage from "../pages/UploadPage";
import StoreContext from "../store/useStore";
import SecondPage from "./SecondPage";

const FirstPage = () => {
  const { showConfig, step } = useContext(StoreContext);

  const renderStep = () => {
    console.log(step,"step");
    
   if (step === 1) {
      return <Config />;
    } else if (step === 2) {
      return <UploadPage />;
    } else {
      return <div>Unknown Step</div>;
    }
  };

  return (
    <>
      {showConfig ? renderStep() : <SecondPage />}
    </>
  );
};

export default FirstPage;
