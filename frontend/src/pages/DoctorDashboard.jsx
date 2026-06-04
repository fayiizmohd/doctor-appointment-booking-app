import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Settings, Calendar } from 'lucide-react';
import { toast } from 'react-toastify';

const DoctorDashboard = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('appointments');
  const [appointments, setAppointments] = useState([]);
  const [profile, setProfile] = useState({ specialty: '', fees: '', hospital: '' });
  
  // Status Modal State
  const [selectedAppt, setSelectedAppt] = useState(null);
  const [status, setStatus] = useState('');
  const [reason, setReason] = useState('');

  const config = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };

  useEffect(() => {
    fetchProfile();
    fetchAppointments();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/doctors/profile', config);
      setProfile({ specialty: data.specialty || '', fees: data.fees || '', hospital: data.hospital || '' });
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAppointments = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/appointments/doctor', config);
      setAppointments(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put('http://localhost:5000/api/doctors/profile', profile, config);
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/appointments/${selectedAppt._id}/status`, { status, doctorReason: reason }, config);
      toast.success('Appointment status updated');
      setSelectedAppt(null);
      setReason('');
      fetchAppointments();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  return (
    <div>
      <div className="flex gap-4 border-b border-slate-200 mb-6 pb-2">
        <button onClick={() => setActiveTab('appointments')} className={`pb-2 px-2 font-medium transition ${activeTab === 'appointments' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}>
          <div className="flex items-center gap-2"><Calendar className="w-4 h-4"/> Schedule</div>
        </button>
        <button onClick={() => setActiveTab('profile')} className={`pb-2 px-2 font-medium transition ${activeTab === 'profile' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}>
          <div className="flex items-center gap-2"><Settings className="w-4 h-4"/> Profile</div>
        </button>
      </div>

      {activeTab === 'profile' && (
        <form onSubmit={handleProfileSubmit} className="max-w-xl space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Specialty</label>
            <input type="text" value={profile.specialty} onChange={e => setProfile({...profile, specialty: e.target.value})} className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. Cardiologist" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Consultation Fees ($)</label>
            <input type="number" value={profile.fees} onChange={e => setProfile({...profile, fees: e.target.value})} className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500" placeholder="0" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Hospital / Clinic Name</label>
            <input type="text" value={profile.hospital} onChange={e => setProfile({...profile, hospital: e.target.value})} className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500" placeholder="Central Hospital" />
          </div>
          <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition w-full mt-4 shadow-lg hover:shadow-xl active:scale-[0.98]">Save Profile</button>
        </form>
      )}

      {activeTab === 'appointments' && (
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {appointments.map(appt => (
            <div key={appt._id} className="border border-slate-200 p-5 rounded-2xl shadow-sm bg-white hover:shadow-md transition">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-center font-bold">
                  {new Date(appt.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                </div>
                <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase
                  ${appt.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 
                    appt.status === 'Approved' ? 'bg-green-100 text-green-700' : 
                    appt.status === 'Completed' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'}`}>
                  {appt.status}
                </span>
              </div>
              <h4 className="font-bold text-lg text-slate-800">Patient: {appt.patientId?.name || 'Unknown'}</h4>
              <p className="text-slate-500 mb-4 block">Time: <span className="font-medium text-slate-700">{appt.timeSlot}</span></p>
              
              <button 
                onClick={() => { setSelectedAppt(appt); setStatus(appt.status); setReason(''); }}
                className="w-full bg-slate-100 hover:bg-blue-50 text-blue-600 hover:text-blue-700 font-semibold py-2 rounded-xl transition border border-transparent hover:border-blue-100"
              >
                Manage Status
              </button>
            </div>
          ))}
          {appointments.length === 0 && <p className="text-slate-500 col-span-2">No appointments scheduled.</p>}
        </div>
      )}

      {/* Management Modal */}
      {selectedAppt && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl">
            <h2 className="text-xl font-bold mb-4">Update Status</h2>
            <form onSubmit={handleStatusUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Status</label>
                <select value={status} onChange={e => setStatus(e.target.value)} className="w-full border border-slate-300 rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approve</option>
                  <option value="Rejected">Reject</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              {(status === 'Rejected' || status === 'Cancelled') && (
                <div>
                  <label className="block text-sm font-medium mb-1">Reason for Rejection</label>
                  <textarea value={reason} onChange={e => setReason(e.target.value)} className="w-full border border-slate-300 rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500" rows="2" placeholder="e.g. Schedule conflict"></textarea>
                </div>
              )}
              <div className="flex gap-4 mt-6 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setSelectedAppt(null)} className="flex-1 bg-slate-100 text-slate-700 py-2 rounded-xl font-medium hover:bg-slate-200">Close</button>
                <button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded-xl font-medium hover:bg-blue-700 shadow-lg">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorDashboard;
