import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

import ShowAlertMessageContext from "../../../Contexts/showAlertMessage/ShowAlertMessageContext";
import AuthContext from "../../../Contexts/AuthContext/AuthContext";

import AppointmentDetailsCard from "../../../Components/AppointmentDetailsCard/AppointmentDetailsCard";

const AppointmentDetails = () => {
  const { appointmentId } = useParams();

  const [appointment, setAppointment] = useState(null);

  const { showAlert } = useContext(ShowAlertMessageContext);
  const { jwtToken } = useContext(AuthContext);

  useEffect(() => {
    const getAppointmentDetails = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/appointments/${appointmentId}`,
          {
            headers: {
              Authorization: `Bearer ${jwtToken}`,
            },
          },
        );

        setAppointment(response.data.data);
      } catch (err) {
        showAlert(
          "error",
          err.response?.data?.message || "Failed to fetch appointment details.",
        );
      }
    };

    getAppointmentDetails();
  }, [appointmentId, jwtToken]);

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-6xl mx-auto px-8">
        {appointment && <AppointmentDetailsCard appointment={appointment} />}
      </div>
    </div>
  );
};

export default AppointmentDetails;
