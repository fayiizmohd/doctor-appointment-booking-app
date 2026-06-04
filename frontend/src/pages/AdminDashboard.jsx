import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Users, Activity, UserCheck, ShieldCheck, UserX, UserMinus } from 'lucide-react';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('analytics');
  const [analytics, setAnalytics] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [usersList, setUsersList] = useState([]);

  const config = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };

  useEffect(() => {
    fetchAnalytics();
    fetchDoctors();
    fetchUsersList();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/admin/analytics', config);
      setAnalytics(data);
    } catch (err) {
      console.error('Failed to load analytics', err);
    }
  };

  const fetchDoctors = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/admin/doctors', config);
      setDoctors(data);
    } catch (err) {
      console.error('Failed to load doctors', err);
    }
  };

  const verifyDoctor = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/doctors/${id}/verify`, {}, config);
      toast.success('Doctor verified successfully');
      fetchDoctors(); // Refresh list
    } catch (error) {
      toast.error('Failed to verify doctor');
    }
  };

  const fetchUsersList = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/admin/users', config);
      setUsersList(data);
    } catch (err) {
      console.error('Failed to load users', err);
    }
  };

  const toggleBlockStatus = async (id) => {
    try {
      const { data } = await axios.put(`http://localhost:5000/api/admin/users/${id}/block`, {}, config);
      toast.success(data.message);
      fetchUsersList(); // Refresh list
    } catch (error) {
      toast.error('Failed to toggle block status');
    }
  };

  return (
    <div>
      <div className="flex gap-4 border-b border-slate-200 mb-6 pb-2">
        <button onClick={() => setActiveTab('analytics')} className={`pb-2 px-2 font-medium transition ${activeTab === 'analytics' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}>
          <div className="flex items-center gap-2"><Activity className="w-4 h-4"/> Analytics</div>
        </button>
        <button onClick={() => setActiveTab('doctors')} className={`pb-2 px-2 font-medium transition ${activeTab === 'doctors' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}>
          <div className="flex items-center gap-2"><UserCheck className="w-4 h-4"/> Doctor Approvals</div>
        </button>
        <button onClick={() => setActiveTab('users')} className={`pb-2 px-2 font-medium transition ${activeTab === 'users' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}>
          <div className="flex items-center gap-2"><Users className="w-4 h-4"/> All Users</div>
        </button>
      </div>

      {activeTab === 'analytics' && analytics && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">Total Patients</p>
              <h3 className="text-3xl font-bold text-slate-800">{analytics.totalPatients}</h3>
            </div>
            <div className="bg-blue-100 p-4 rounded-full">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">Total Doctors</p>
              <h3 className="text-3xl font-bold text-slate-800">{analytics.totalDoctors}</h3>
            </div>
            <div className="bg-indigo-100 p-4 rounded-full">
              <UserCheck className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">Total Appointments</p>
              <h3 className="text-3xl font-bold text-slate-800">{analytics.totalAppointments}</h3>
            </div>
            <div className="bg-purple-100 p-4 rounded-full">
              <Activity className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">Completed Appointments</p>
              <h3 className="text-3xl font-bold text-slate-800">{analytics.completedAppointments}</h3>
            </div>
            <div className="bg-green-100 p-4 rounded-full">
              <ShieldCheck className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      )}

      {activeTab === 'doctors' && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-sm">
                <th className="px-6 py-4 font-medium">Doctor Name</th>
                <th className="px-6 py-4 font-medium">Email</th>
                <th className="px-6 py-4 font-medium">Specialty</th>
                <th className="px-6 py-4 font-medium text-right">Action / Status</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map(doc => (
                <tr key={doc._id} className="border-b border-slate-100 hover:bg-slate-50/50 transition">
                  <td className="px-6 py-4 font-semibold text-slate-800">Dr. {doc.name}</td>
                  <td className="px-6 py-4 text-slate-500">{doc.email}</td>
                  <td className="px-6 py-4 text-slate-600 font-medium">{doc.specialty || '-'}</td>
                  <td className="px-6 py-4 text-right">
                    {doc.isVerified ? (
                      <span className="inline-flex items-center gap-1 text-green-700 bg-green-50 px-3 py-1 rounded-full text-sm font-semibold">
                        <ShieldCheck className="w-4 h-4" /> Verified
                      </span>
                    ) : (
                      <button 
                        onClick={() => verifyDoctor(doc._id)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition shadow-sm"
                      >
                        Verify Now
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {doctors.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-8 text-slate-500">No doctors registered yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-sm">
                <th className="px-6 py-4 font-medium">Name</th>
                <th className="px-6 py-4 font-medium">Email</th>
                <th className="px-6 py-4 font-medium">Role</th>
                <th className="px-6 py-4 font-medium text-right">Status / Action</th>
              </tr>
            </thead>
            <tbody>
              {usersList.map(u => (
                <tr key={u._id} className="border-b border-slate-100 hover:bg-slate-50/50 transition">
                  <td className="px-6 py-4 font-semibold text-slate-800">{u.name}</td>
                  <td className="px-6 py-4 text-slate-500">{u.email}</td>
                  <td className="px-6 py-4 text-slate-600 font-medium capitalize">{u.role}</td>
                  <td className="px-6 py-4 text-right">
                    {u.role === 'admin' ? (
                      <span className="text-slate-400 text-sm italic">Admin</span>
                    ) : (
                      <div className="flex items-center justify-end gap-3">
                        {u.isBlocked ? (
                           <span className="inline-flex items-center gap-1 text-red-700 bg-red-50 px-3 py-1 rounded-full text-sm font-semibold">
                             <UserX className="w-4 h-4" /> Blocked
                           </span>
                        ) : (
                           <span className="inline-flex items-center gap-1 text-green-700 bg-green-50 px-3 py-1 rounded-full text-sm font-semibold">
                             <ShieldCheck className="w-4 h-4" /> Active
                           </span>
                        )}
                        <button 
                          onClick={() => toggleBlockStatus(u._id)}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition shadow-sm text-white ${u.isBlocked ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}
                        >
                          {u.isBlocked ? 'Unblock' : 'Block'}
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {usersList.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-8 text-slate-500">No users found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
