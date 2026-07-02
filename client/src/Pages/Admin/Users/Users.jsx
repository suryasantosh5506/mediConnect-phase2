import React, { useContext, useEffect, useState } from "react";
import axios from "axios";

import AuthContext from "../../../Contexts/AuthContext/AuthContext";
import ShowAlertMessageContext from "../../../Contexts/showAlertMessage/ShowAlertMessageContext";

const Users = () => {
  const { jwtToken } = useContext(AuthContext);
  const { showAlert } = useContext(ShowAlertMessageContext);

  const [users, setUsers] = useState([]);

  useEffect(() => {
    const getUsers = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/admin/users",
          {
            headers: {
              Authorization: `Bearer ${jwtToken}`,
            },
          },
        );

        setUsers(response.data.data);
      } catch (err) {
        showAlert(
          "error",
          err.response?.data?.message || "Failed to fetch users.",
        );
      }
    };

    getUsers();
  }, [jwtToken, showAlert]);

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-8">
        <h1 className="text-5xl font-bold text-gray-900 mb-10">All Users</h1>

        {users.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
            <h2 className="text-2xl font-semibold text-gray-700">
              No Users Found
            </h2>

            <p className="text-gray-500 mt-3">There are no registered users.</p>
          </div>
        ) : (
          <div className="overflow-x-auto bg-white rounded-3xl shadow-lg">
            <table className="w-full">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Profile</th>
                  <th className="px-6 py-4 text-left">Name</th>
                  <th className="px-6 py-4 text-left">Email</th>
                  <th className="px-6 py-4 text-left">Phone</th>
                  <th className="px-6 py-4 text-left">Role</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr
                    key={user._id}
                    className="border-b hover:bg-slate-50 transition"
                  >
                    <td className="px-6 py-4">
                      <img
                        src={
                          user.profileImage ||
                          `https://ui-avatars.com/api/?name=${encodeURIComponent(
                            user.name,
                          )}&background=2563eb&color=fff`
                        }
                        alt={user.name}
                        className="w-14 h-14 rounded-full object-cover"
                      />
                    </td>

                    <td className="px-6 py-4 font-semibold">{user.name}</td>

                    <td className="px-6 py-4 text-gray-600">{user.email}</td>

                    <td className="px-6 py-4">{user.phone}</td>

                    <td className="px-6 py-4">
                      <span
                        className={`px-4 py-2 rounded-full text-sm font-semibold ${
                          user.role === "admin"
                            ? "bg-red-100 text-red-700"
                            : user.role === "doctor"
                              ? "bg-green-100 text-green-700"
                              : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Users;
