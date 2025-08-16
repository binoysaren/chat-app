import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useDispatch, useSelector } from "react-redux";
import { signInAccount } from '../redux/authReducer/action';
import CustomInput from '../components/CommonComponents/CustomInput';
import CustomPasswordInput from '../components/CommonComponents/CustomPasswordInput';
import logo from "../assets/logo.png";

const Signin = () => {
  const dispatch = useDispatch();
  const sign_in_processing = useSelector((state) => state.authReducer.sign_in_processing);
  const sign_in_message = useSelector((state) => state.authReducer.sign_in_message);
  const sign_in_success = useSelector((state) => state.authReducer.sign_in_success);
  const sign_in_failed = useSelector((state) => state.authReducer.sign_in_failed);

  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  // handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle user form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const user = {
      password: formData.password.trim(),
      email: formData.email.trim(),
    };

    if (user.password.length > 30 || user.email.length > 40) {
      toast.error('⚠️ Maximum input length exceeded', { position: toast.POSITION.BOTTOM_LEFT });
      return;
    } else {
      dispatch(signInAccount(user));
    }
  };

  // useEffect for login response
  useEffect(() => {
    if (!sign_in_processing && sign_in_failed && !sign_in_success) {
      toast.error(sign_in_message, { position: toast.POSITION.BOTTOM_LEFT });
    }
    if (!sign_in_processing && !sign_in_failed && sign_in_success) {
      toast.success("🎉 Login Successful!", { position: toast.POSITION.BOTTOM_LEFT });

      setTimeout(() => {
        navigate("/");
      }, 500);
    }
  }, [sign_in_processing, sign_in_success, sign_in_failed]);

  return (
    <section className="bg-gradient-to-r from-purple-200 via-pink-200 to-yellow-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
        <a href="#" className="flex items-center mb-6 text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-500">
          <img className="w-12 h-12 mr-3 drop-shadow-lg" src={logo} alt="logo" />
          Chat Universe 🚀
        </a>

        <div className="w-full bg-white rounded-2xl shadow-xl md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border dark:border-gray-700">
          <div className="p-6 space-y-6 sm:p-8">
            <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 md:text-3xl">
              🔑 Sign in to Continue
            </h1>
            <form className="space-y-5" onSubmit={handleSubmit} action="#">
              
              <CustomInput
                label={<span className="block text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-blue-400 hover:scale-105 transition-transform duration-200">📧 Your Email</span>}
                value={formData.email}
                onChange={handleChange}
                name="email"
                type="email"
                placeholder="name@example.com"
                required
              />

              <CustomPasswordInput
                label={<span className="block text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-teal-400 hover:scale-105 transition-transform duration-200">🔒 Password</span>}
                value={formData.password}
                onChange={handleChange}
                name="password"
                placeholder="••••••••"
                required
              />

              <button
                type="submit"
                disabled={sign_in_processing}
                className={`w-full text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 hover:opacity-90 focus:ring-4 focus:outline-none focus:ring-pink-300 font-semibold rounded-xl text-base px-5 py-3 shadow-lg transition duration-200 ${sign_in_processing ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {sign_in_processing ? (
                  <div className="flex items-center justify-center">
                    <span className="mr-2">⏳ Please wait</span>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  </div>
                ) : (
                  '🚀 Sign In'
                )}
              </button>

              <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                Don’t have an account?
                <span
                  onClick={() => navigate("/signup")}
                  className="cursor-pointer font-bold ml-2 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 hover:underline"
                >
                  ✨ Sign up
                </span>
              </p>
            </form>
          </div>
        </div>
      </div>

      <ToastContainer />
    </section>
  );
};

export default Signin;
