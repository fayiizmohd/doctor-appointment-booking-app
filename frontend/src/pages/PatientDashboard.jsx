import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Calendar, Clock, MapPin, User as UserIcon } from 'lucide-react';
import { toast } from 'react-toastify';

const PatientDashboard = () => {
  const { user } = useContext(AuthContext);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [activeTab, setActiveTab] = useState('doctors');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');

  const config = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const docRes = await axios.get('http://localhost:5000/api/doctors', config);
      const apptRes = await axios.get('http://localhost:5000/api/appointments/patient', config);
      setDoctors(docRes.data);
      setAppointments(apptRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleBook = async (e) => {
    e.preventDefault();
    if (!selectedDoctor || !date || !timeSlot) return toast.error('Please fill all fields');
    
    try {
      await axios.post('http://localhost:5000/api/appointments', {
        doctorId: selectedDoctor._id,
        date,
        timeSlot
      }, config);
      toast.success('Appointment booked successfully!');
      setSelectedDoctor(null);
      fetchData(); // refresh
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
    }
  };

  return (
    <div>
      <div className="flex gap-4 border-b border-slate-200 mb-6 pb-2">
        <button onClick={() => setActiveTab('doctors')} className={`pb-2 px-2 font-medium transition ${activeTab === 'doctors' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}>
          Find a Doctor
        </button>
        <button onClick={() => setActiveTab('appointments')} className={`pb-2 px-2 font-medium transition ${activeTab === 'appointments' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}>
          My Appointments
        </button>
      </div>

      {activeTab === 'doctors' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map(doc => (
            <div key={doc._id} className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <UserIcon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg text-slate-800">Dr. {doc.name}</h3>
              <p className="text-sm text-blue-600 font-medium mb-3">{doc.specialty || 'General Practitioner'}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <MapPin className="w-4 h-4" /> <span>{doc.hospital || 'Not assigned'}</span>
                </div>
                <div className="text-sm font-semibold text-green-700 bg-green-50 px-2 py-1 rounded inline-block">
                  Fee: ${doc.fees || 0}
                </div>
              </div>
              
              <button onClick={() => setSelectedDoctor(doc)} className="w-full bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700 font-medium py-2 rounded-xl transition">
                Book Appointment
              </button>
            </div>
          ))}
          {doctors.length === 0 && <p className="text-slate-500">No verified doctors available.</p>}
        </div>
      )}

      {activeTab === 'appointments' && (
        <div className="space-y-4">
          {appointments.map(appt => (
            <div key={appt._id} className="flex flex-col md:flex-row items-center justify-between border border-slate-200 p-4 rounded-xl shadow-sm bg-slate-50">
              <div className="flex items-center gap-4">
                <div className="bg-indigo-100 p-3 rounded-full">
                  <Calendar className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">Dr. {appt.doctorId?.name || 'Unknown'}</h4>
                  <div className="flex gap-4 text-sm text-slate-500 mt-1">
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4"/> {appt.timeSlot}</span>
                    <span>{new Date(appt.date).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 md:mt-0 flex flex-col items-end gap-1">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide
                  ${appt.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 
                    appt.status === 'Approved' ? 'bg-green-100 text-green-700' : 
                    appt.status === 'Completed' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'}`}>
                  {appt.status}
                </span>
                {appt.doctorReason && <span className="text-xs text-red-500">Note: {appt.doctorReason}</span>}
              </div>
            </div>
          ))}
          {appointments.length === 0 && <p className="text-slate-500">No appointments found.</p>}
        </div>
      )}

      {selectedDoctor && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl">
            <h2 className="text-2xl font-bold mb-1">Book Appointment</h2>
            <p className="text-slate-500 mb-6 flex justify-between items-center">
              <span>Dr. {selectedDoctor.name}</span>
              <span className="font-bold text-green-600">${selectedDoctor.fees || 0}</span>
            </p>
            
            <form onSubmit={handleBook} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Date</label>
                <input type="date" value={date} onChange={e => setDate(e.target.value)} min={new Date().toISOString().split('T')[0]} required className="w-full border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent rounded-lg p-2 transition" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Time Slot</label>
                <select value={timeSlot} onChange={e => setTimeSlot(e.target.value)} required className="w-full border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent rounded-lg p-2 transition">
                  <option value="">Select a time</option>
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="01:00 PM">01:00 PM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="03:00 PM">03:00 PM</option>
                  <option value="04:00 PM">04:00 PM</option>
                </select>
              </div>
              
              <div className="flex gap-4 mt-6 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setSelectedDoctor(null)} className="flex-1 bg-slate-100 text-slate-700 py-2 rounded-xl font-medium hover:bg-slate-200 transition">Cancel</button>
                <button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded-xl font-medium hover:bg-blue-700 transition shadow-lg">Confirm Booking</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientDashboard;
