import { useLocation } from "react-router-dom";

const Dashboard = () => {
  const location = useLocation();
  const { name, city, mobile, companyname, companylocation, coption, reason } = location.state;

  return (
    <div className="min-h-screen bg-gradient-to br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white p-8 rounded-3xl shadow-2xl border border-blue-100 transform hover:scale-[1.01] transition duration-300">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-blue-800 mb-4">Permission Letter</h1>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* From Section */}
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-gray-700 border-b-2 border-blue-500 pb-2">
                From
              </h2>
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                  <p className="text-sm text-gray-600">Name</p>
                  <p className="text-lg font-medium text-gray-800">{name}</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                  <p className="text-sm text-gray-600">City</p>
                  <p className="text-lg font-medium text-gray-800">{city}</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                  <p className="text-sm text-gray-600">Mobile</p>
                  <p className="text-lg font-medium text-gray-800">{mobile}</p>
                </div>
              </div>
            </div>

            {/* To Section */}
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-gray-700 border-b-2 border-green-500 pb-2">
                To
              </h2>
              <div className="space-y-4">
                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                  <p className="text-sm text-gray-600">Recipient</p>
                  <p className="text-lg font-medium text-gray-800">The {coption}</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                  <p className="text-sm text-gray-600">Company Name</p>
                  <p className="text-lg font-medium text-gray-800">{companyname}</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                  <p className="text-sm text-gray-600">Company Location</p>
                  <p className="text-lg font-medium text-gray-800">{companylocation}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Letter Body */}
          <div className="mt-12 space-y-8">
            <div>
              <p className="text-lg text-gray-700 mb-6">Respected Sir/Madam,</p>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <p className="text-gray-800 leading-relaxed text-lg">{reason}</p>
              </div>
            </div>

            {/* Closing */}
            <div className="space-y-6">
              <p className="text-center text-lg text-gray-700 mt-8">
                Thanking you,
              </p>
              <div className="text-right space-y-2">
                <p className="text-lg text-gray-700">Your Faithfully,</p>
                <p className="text-xl font-semibold text-blue-800">{name}</p>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="mt-12 pt-8 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-500">
              This is a computer generated permission letter
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;