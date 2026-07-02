import React from "react";
import { useState } from "react";
import ShowAlertMessageContext from "./ShowAlertMessageContext";

const ShowAlertMessageProvider = ({ children }) => {
  const [alert, setAlert] = useState({});

  const showAlert = (type, message) => {
    setAlert({
      show: true,
      type,
      message,
    });

    setTimeout(() => {
      setAlert({
        show: false,
        type: "",
        message: "",
      });
    }, 3000);
  };

  return (
    <ShowAlertMessageContext.Provider
      value={{
        alert,
        showAlert,
      }}
    >
      {children}
    </ShowAlertMessageContext.Provider>
  );
};

export default ShowAlertMessageProvider;
