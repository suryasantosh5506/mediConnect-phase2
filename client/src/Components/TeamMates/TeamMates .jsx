import React from "react";

const teamMembers = [
  {
    name: "Golla Sharath",
    initials: "GS",
    role: "Team Lead",
    domain: "Backend",
  },
  {
    name: "Kotti Kodanda Ramu",
    initials: "KR",
    role: "Team Member",
    domain: "Database",
  },
  {
    name: "Ganesh Reddy",
    initials: "GR",
    role: "Team Member",
    domain: "Frontend",
  },
  {
    name: "Kovvuri Surya Bhaskara Santosh Reddy",
    initials: "KS",
    role: "Team Member",
    domain: "Backend",
  },
];

const TeamMembers = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="bg-blue-100 text-blue-600 px-5 py-2 rounded-full font-semibold">
            Our Team
          </span>

          <h2 className="text-5xl font-bold text-gray-900 mt-6">
            Meet the Minds Behind MediConnect
          </h2>

          <p className="text-gray-600 text-lg mt-5 max-w-3xl mx-auto">
            MediConnect was built through teamwork, dedication, and a shared
            vision of simplifying healthcare appointments for everyone.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-2"
            >
              {/* Top Gradient */}
              <div className="h-24 bg-gradient-to-r from-blue-600 to-cyan-500"></div>

              {/* Avatar */}
              <div className="flex justify-center -mt-14">
                <div className="w-28 h-28 rounded-full border-[6px] border-white shadow-lg bg-white flex items-center justify-center">
                  <span className="text-4xl font-bold text-blue-600">
                    {member.initials}
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="px-6 pb-8 text-center">
                <h3 className="text-2xl font-bold text-gray-900 mt-5">
                  {member.name}
                </h3>

                <p className="text-blue-600 font-semibold mt-2">
                  {member.role}
                </p>

                <div className="mt-5 inline-flex items-center px-5 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold">
                  💼 {member.domain}
                </div>

                <div className="mt-6 border-t pt-5">
                  <p className="text-gray-500 text-sm">
                    Dedicated to delivering a secure, scalable and reliable
                    healthcare platform.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-20 text-center">
          <h3 className="text-3xl font-bold text-gray-900">
            Together We Build Better Healthcare Solutions
          </h3>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto text-lg">
            Every feature in MediConnect reflects collaboration, innovation, and
            the commitment of our team to create a seamless healthcare
            experience.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TeamMembers;
