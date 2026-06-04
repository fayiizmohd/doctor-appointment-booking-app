import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { AuthContext } from '../context/AuthContext';
import { UserPlus } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'patient'
  });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('http://localhost:5000/api/auth/register', formData);
      login(data);
      toast.success('Registration successful!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-md mx-auto mt-12 bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
      <div className="text-center mb-8">
        <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <UserPlus className="w-8 h-8 text-blue-600" />
        </div>
        <h2 className="text-3xl font-bold text-slate-800">Create Account</h2>
        <p className="text-slate-500 mt-2">Join MediSched today</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            placeholder="John Doe"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            placeholder="you@example.com"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            placeholder="••••••••"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">I am a...</label>
          <div className="flex gap-4">
            <label className="flex-1 flex items-center justify-center p-3 border rounded-xl cursor-pointer hover:bg-slate-50 transition peer-checked:border-blue-500 peer-checked:bg-blue-50 relative">
              <input 
                type="radio" 
                name="role" 
                value="patient" 
                checked={formData.role === 'patient'} 
                onChange={handleChange}
                className="sr-only"
              />
              <span className={`font-medium ${formData.role === 'patient' ? 'text-blue-600' : 'text-slate-600'}`}>Patient</span>
              {formData.role === 'patient' && <div className="absolute inset-0 border-2 border-blue-500 rounded-xl pointer-events-none"></div>}
            </label>
            <label className="flex-1 flex items-center justify-center p-3 border rounded-xl cursor-pointer hover:bg-slate-50 transition peer-checked:border-blue-500 peer-checked:bg-blue-50 relative">
              <input 
                type="radio" 
                name="role" 
                value="doctor" 
                checked={formData.role === 'doctor'} 
                onChange={handleChange}
                className="sr-only"
              />
              <span className={`font-medium ${formData.role === 'doctor' ? 'text-blue-600' : 'text-slate-600'}`}>Doctor</span>
              {formData.role === 'doctor' && <div className="absolute inset-0 border-2 border-blue-500 rounded-xl pointer-events-none"></div>}
            </label>
          </div>
        </div>
        
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition shadow-lg hover:shadow-xl mt-4 active:scale-[0.98]"
        >
          Sign Up
        </button>
      </form>

      <p className="text-center mt-6 text-slate-500">
        Already have an account?{' '}
        <Link to="/login" className="text-blue-600 font-semibold hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
};

export default Register;
