import React from "react";

const Services = () => {
  const services = [
    {
      icon: "🩺",
      title: "Find Expert Doctors",
      description:
        "Browse experienced and verified doctors across multiple specialties.",
    },
    {
      icon: "📅",
      title: "Easy Appointment Booking",
      description:
        "Book appointments with your preferred doctor in just a few clicks.",
    },
    {
      icon: "🔒",
      title: "Secure Records",
      description:
        "Your appointments and personal information remain safe and protected.",
    },
    {
      icon: "⚡",
      title: "Quick Support",
      description:
        "Our platform is designed to provide a smooth and hassle-free experience.",
    },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="inline-block bg-blue-100 text-blue-600 px-5 py-2 rounded-full font-semibold">
            Our Services
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold text-gray-900">
            Healthcare Services
            <span className="text-blue-600"> You Can Trust</span>
          </h2>

          <p className="mt-5 max-w-3xl mx-auto text-lg text-gray-600 leading-8">
            MediConnect makes healthcare simple by helping patients connect with
            qualified doctors, schedule appointments, and manage their
            healthcare journey securely.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-4xl mb-6">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-7">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
