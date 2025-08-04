
'use client';

import { useState } from 'react';

export default function AppointmentList() {
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const appointments = [
    { 
      id: 1, 
      time: '09:00 AM', 
      date: '2024-01-15',
      patient: 'Rajesh Kumar', 
      doctor: 'Dr. Meera Patel', 
      type: 'Consultation',
      status: 'confirmed',
      phone: '+91 98765 43210',
      email: 'rajesh.kumar@gmail.com'
    },
    { 
      id: 2, 
      time: '10:30 AM', 
      date: '2024-01-15',
      patient: 'Priya Sharma', 
      doctor: 'Dr. Suresh Gupta', 
      type: 'Follow-up',
      status: 'pending',
      phone: '+91 87654 32109',
      email: 'priya.sharma@yahoo.com'
    },
    { 
      id: 3, 
      time: '02:00 PM', 
      date: '2024-01-15',
      patient: 'Amit Singh', 
      doctor: 'Dr. Rajesh Kumar', 
      type: 'Check-up',
      status: 'completed',
      phone: '+91 76543 21098',
      email: 'amit.singh@hotmail.com'
    },
    { 
      id: 4, 
      time: '03:30 PM', 
      date: '2024-01-16',
      patient: 'Kavya Reddy', 
      doctor: 'Dr. Anita Verma', 
      type: 'Surgery',
      status: 'confirmed',
      phone: '+91 65432 10987',
      email: 'kavya.reddy@gmail.com'
    },
    { 
      id: 5, 
      time: '04:45 PM', 
      date: '2024-01-16',
      patient: 'Rohit Agarwal', 
      doctor: 'Dr. Pradeep Singh', 
      type: 'Consultation',
      status: 'cancelled',
      phone: '+91 54321 09876',
      email: 'rohit.agarwal@rediffmail.com'
    },
    { 
      id: 6, 
      time: '11:15 AM', 
      date: '2024-01-17',
      patient: 'Anita Verma', 
      doctor: 'Dr. Kavya Reddy', 
      type: 'Follow-up',
      status: 'pending',
      phone: '+91 43210 98765',
      email: 'anita.verma@gmail.com'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'completed':
        return 'bg-blue-100 text-blue-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Surgery':
        return 'bg-red-50 text-red-600 border-red-200';
      case 'Follow-up':
        return 'bg-yellow-50 text-yellow-600 border-yellow-200';
      case 'Check-up':
        return 'bg-blue-50 text-blue-600 border-blue-200';
      default:
        return 'bg-green-50 text-green-600 border-green-200';
    }
  };

  const filteredAppointments = appointments.filter(appointment => {
    const matchesStatus = filterStatus === 'all' || appointment.status === filterStatus;
    const matchesSearch = appointment.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.doctor.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100">
      <div className="p-6 border-b border-gray-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
          <h2 className="text-xl font-semibold text-gray-900">All Appointments</h2>
          
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
            <div className="relative">
              <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm"></i>
              <input
                type="text"
                placeholder="Search patients or doctors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-full sm:w-64"
              />
            </div>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm pr-8"
            >
              <option value="all">All Status</option>
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left py-3 px-6 font-medium text-gray-600 text-sm">Patient</th>
              <th className="text-left py-3 px-6 font-medium text-gray-600 text-sm">Doctor</th>
              <th className="text-left py-3 px-6 font-medium text-gray-600 text-sm">Date & Time</th>
              <th className="text-left py-3 px-6 font-medium text-gray-600 text-sm">Type</th>
              <th className="text-left py-3 px-6 font-medium text-gray-600 text-sm">Status</th>
              <th className="text-left py-3 px-6 font-medium text-gray-600 text-sm">Contact</th>
              <th className="text-left py-3 px-6 font-medium text-gray-600 text-sm">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAppointments.map((appointment) => (
              <tr key={appointment.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="py-4 px-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <i className="ri-user-line text-blue-600 text-sm"></i>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{appointment.patient}</p>
                      <p className="text-sm text-gray-500">ID: {appointment.id.toString().padStart(4, '0')}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <p className="font-medium text-gray-900">{appointment.doctor}</p>
                </td>
                <td className="py-4 px-6">
                  <p className="font-medium text-gray-900">{new Date(appointment.date).toLocaleDateString()}</p>
                  <p className="text-sm text-gray-500">{appointment.time}</p>
                </td>
                <td className="py-4 px-6">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getTypeColor(appointment.type)}`}>
                    {appointment.type}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(appointment.status)}`}>
                    {appointment.status}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <div className="space-y-1">
                    <p className="text-sm text-gray-600">{appointment.phone}</p>
                    <p className="text-xs text-gray-500">{appointment.email}</p>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center space-x-2">
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-blue-100 transition-colors text-blue-600">
                      <i className="ri-edit-line text-sm"></i>
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-100 transition-colors text-red-600">
                      <i className="ri-delete-bin-line text-sm"></i>
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors text-gray-600">
                      <i className="ri-more-line text-sm"></i>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredAppointments.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="ri-calendar-2-line text-gray-400 text-2xl"></i>
          </div>
          <p className="text-gray-500 text-lg mb-2">No appointments found</p>
          <p className="text-gray-400 text-sm">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
}
