import React from "react";

const About = () => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side */}
          <div>
            <span className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full font-semibold mb-5">
              About MediConnect
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Healthcare Made
              <span className="text-blue-600"> Simple & Accessible</span>
            </h2>

            <p className="mt-6 text-gray-600 leading-8 text-lg">
              MediConnect is a modern healthcare platform designed to bridge the
              gap between patients and qualified doctors. Our goal is to
              simplify appointment booking while ensuring a secure, reliable,
              and hassle-free healthcare experience.
            </p>

            <p className="mt-5 text-gray-600 leading-8 text-lg">
              Whether you're looking for a specialist, managing appointments, or
              applying as a healthcare professional, MediConnect provides
              everything you need in one place.
            </p>
          </div>

          {/* Right Side */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-blue-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-5xl mb-4">🩺</div>

              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Qualified Doctors
              </h3>

              <p className="text-gray-600">
                Connect with trusted and verified healthcare professionals.
              </p>
            </div>

            <div className="bg-cyan-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-5xl mb-4">📅</div>

              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Easy Booking
              </h3>

              <p className="text-gray-600">
                Schedule appointments in just a few clicks.
              </p>
            </div>

            <div className="bg-indigo-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-5xl mb-4">🔒</div>

              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Secure Platform
              </h3>

              <p className="text-gray-600">
                Your personal and medical information remains protected.
              </p>
            </div>

            <div className="bg-green-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-5xl mb-4">⚡</div>

              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Fast Support
              </h3>

              <p className="text-gray-600">
                Get quick assistance whenever you need help.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
