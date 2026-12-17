
import { useState,useEffect } from "react";
import Nav from './nav';
import api from "./service/api";
import SuccessPopup from "./successPop";
import ErrorPopup from "./errorPopup";

export default function FromMail() {

  
  const [loading,setLoading] = useState(false);
  const [successPopup, setSuccessPopup] = useState(false);
  const[errorPopup, setErrorPopup] = useState(false);
  const [message,setMessage] = useState('');
  const [formData, setFormData] = useState({
    password: "",
    email: ""
});

useEffect(() => {
    getFromMailData();
}, []);

async function getFromMailData() {
    try {
        const response = await api.get('/get-from-mail');
        const result = response.data;

        console.log('result', result);

        if (!result.success) return;

        setFormData({
            email: result?.data?.email || "",
            password: result?.data?.password || ""
        });

    } catch (error) {
        console.log(error);
    }
}
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessPopup(false);
    setErrorPopup(false);
    setLoading(true);

    try {
        const response = await api.post('/from-mail/save', formData);
        const result = response.data;

        setMessage(result.message); 
        if (result.success) {
          setSuccessPopup(true);
            navigate('/bulk-mail');
        }else{
          setErrorPopup(true);
        }
    } catch (error) {
        console.log('from mail   error:', error.message);
        setErrors({
            backend: 'Unable to connect to server'
        });

    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
        <Nav/>
        {successPopup && <SuccessPopup message={message} />}
        {errorPopup && <ErrorPopup message={message} />}
      {/* Form Card */}
      <main className="flex justify-center px-4 py-16">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg border border-gray-200 p-7">

          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Add Details
          </h2>

          <p className="text-sm text-gray-500 mb-6">
            Please enter your details below.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="text"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
              />
            </div>


            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full cursor-pointer bg-rose-600 hover:bg-rose-700 text-white font-semibold py-2.5 rounded-lg transition duration-200"
            >
              {loading ? 'Please wait...' : 'Submit'}
            </button>
            <button
            type="button"
            onClick={() => window.history.back()}
            className="w-full cursor-pointer bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2.5 rounded-lg transition duration-200"
            >
            Back
            </button>

          </form>
        </div>
      </main>
    </div>
  );
}
