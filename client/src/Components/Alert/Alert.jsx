import React, { useContext } from "react";
import ShowAlertMessageContext from "../../Contexts/showAlertMessage/ShowAlertMessageContext";

const Alert = () => {
  const { alert } = useContext(ShowAlertMessageContext);

  if (!alert.show) return null;

  const bg =
    alert.type === "success"
      ? "bg-green-600"
      : alert.type === "error"
        ? "bg-red-600"
        : alert.type === "warning"
          ? "bg-yellow-500"
          : "bg-blue-600";

  return (
    <div className="fixed top-5 right-5 z-50">
      <div
        className={`${bg} text-white px-6 py-4 rounded-xl shadow-2xl font-semibold animate-slideIn`}
      >
        {alert.message}
      </div>
    </div>
  );
};

export default Alert;
