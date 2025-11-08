import { useEffect, useState } from "react";

const Register = () => {
  const [form, setForm] = useState({ email: "", password: "", mobile: "" });
  const [formdatas, setFormdatas] = useState([]);
  const [msg, setMsg] = useState();

  const handledata = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    localStorage.setItem("usertable", JSON.stringify(formdatas));
  }, [formdatas]);

  useEffect(() => {
    const datas = localStorage.getItem("usertable");
    if (datas) setFormdatas(JSON.parse(datas));
  }, []);

  const validation = () => {
    if (!form.email.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/))
      return "Invalid Email Format";
    if (form.password.length < 6)
      return "Password must be at least 6 characters";
    if (!form.mobile.match(/^\d{10}$/))
      return "Please enter a 10-digit mobile number";
    return "";
  };

  const handlesubmit = (a) => {
    a.preventDefault();
    const msg = validation();
    if (msg) {
      setMsg(msg);
      return;
    }

    setFormdatas([...formdatas, form]);
    alert("Register Successfully Done");
    setMsg("");
    setForm({ email: "", password: "", mobile: "" });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Register
          </h2>
          
          <form onSubmit={handlesubmit} className="space-y-6">
            <div>
              <input
                type="email"
                name="email"
                value={form.email}
                placeholder="Email Address"
                onChange={handledata}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition duration-300"
              />
            </div>
            
            <div>
              <input
                type="password"
                name="password"
                value={form.password}
                placeholder="Password"
                onChange={handledata}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition duration-300"
              />
            </div>
            
            <div>
              <input
                type="text"
                name="mobile"
                value={form.mobile}
                placeholder="Phone Number"
                onChange={handledata}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition duration-300"
              />
            </div>
            
            <div>
              <input
                type="submit"
                value="Register"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-300 cursor-pointer"
              />
            </div>
          </form>
          
          {msg && (
            <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              {msg}
            </div>
          )}
        </div>
      </div>

      {/* Users Table */}
      {formdatas.length > 0 && (
        <div className="max-w-4xl mx-auto mt-12 bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-xl font-semibold text-gray-800">Registered Users</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Mobile
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {formdatas.map((e, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition duration-300">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                      {e.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                      {e.mobile}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Register;