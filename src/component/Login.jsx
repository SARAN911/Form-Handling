import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [datas, setDatas] = useState({
    name: "", city: "", mobile: "", companyname: "", 
    companylocation: "", coption: "", reason: ""
  });

  const handlechang = (e) => {
    setDatas({ ...datas, [e.target.name]: e.target.value });
  };

  const handlesubmit = (e) => {
    e.preventDefault();
    navigate("/dashbord", { state: datas });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Permission Letter Generator
          </h2>
          
          <form onSubmit={handlesubmit} className="space-y-6">
            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Full Name"
                  onChange={handlechang}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition duration-300"
                />
              </div>
              
              <div>
                <input
                  type="text"
                  name="city"
                  placeholder="Your City"
                  onChange={handlechang}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition duration-300"
                />
              </div>
            </div>

            <div>
              <input
                type="text"
                name="mobile"
                placeholder="Your Mobile Number"
                onChange={handlechang}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition duration-300"
              />
            </div>

            {/* Company Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <input
                  type="text"
                  name="companyname"
                  placeholder="Company Name"
                  onChange={handlechang}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition duration-300"
                />
              </div>
              
              <div>
                <input
                  type="text"
                  name="companylocation"
                  placeholder="Company Location"
                  onChange={handlechang}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition duration-300"
                />
              </div>
            </div>

            {/* Recipient Selection */}
            <div>
              <select
                onChange={handlechang}
                name="coption"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition duration-300"
              >
                <option value="" selected disabled>Select Recipient...</option>
                <option value="Manager">Manager</option>
                <option value="TL">Team Lead</option>
                <option value="General Manager">General Manager</option>
              </select>
            </div>

            {/* Reason Textarea */}
            <div>
              <textarea
                onChange={handlechang}
                name="reason"
                placeholder="Please state your reason for permission..."
                rows="6"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition duration-300 resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div>
              <input
                type="submit"
                value="Generate Permission Letter"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-300 cursor-pointer"
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;