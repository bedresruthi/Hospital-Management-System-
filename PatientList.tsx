
'use client';

interface Patient {
  id: number;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  status: 'active' | 'inactive' | 'critical';
  lastVisit: string;
  diagnosis: string;
  address?: string;
  emergencyContact?: string;
  bloodType?: string;
  allergies?: string;
  medicalHistory?: string;
}

interface PatientListProps {
  patients: Patient[];
  searchTerm: string;
  filterStatus: string;
}

export default function PatientList({ patients, searchTerm, filterStatus }: PatientListProps) {
  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.diagnosis.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || patient.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'critical': return 'bg-red-100 text-red-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="text-left py-3 px-6 font-medium text-gray-600">Patient</th>
            <th className="text-left py-3 px-6 font-medium text-gray-600">Contact</th>
            <th className="text-left py-3 px-6 font-medium text-gray-600">Status</th>
            <th className="text-left py-3 px-6 font-medium text-gray-600">Last Visit</th>
            <th className="text-left py-3 px-6 font-medium text-gray-600">Diagnosis</th>
            <th className="text-left py-3 px-6 font-medium text-gray-600">Blood Type</th>
            <th className="text-left py-3 px-6 font-medium text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredPatients.map((patient) => (
            <tr key={patient.id} className="border-t border-gray-100 hover:bg-gray-50">
              <td className="py-4 px-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <i className="ri-user-line text-blue-600"></i>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{patient.name}</p>
                    <p className="text-sm text-gray-600">{patient.age} years, {patient.gender}</p>
                    {patient.address && (
                      <p className="text-xs text-gray-500">{patient.address}</p>
                    )}
                  </div>
                </div>
              </td>
              <td className="py-4 px-6">
                <div>
                  <p className="text-gray-900">{patient.phone}</p>
                  <p className="text-sm text-gray-600">{patient.email}</p>
                  {patient.emergencyContact && (
                    <p className="text-xs text-gray-500">Emergency: {patient.emergencyContact}</p>
                  )}
                </div>
              </td>
              <td className="py-4 px-6">
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium capitalize ${getStatusColor(patient.status)}`}>
                  {patient.status}
                </span>
              </td>
              <td className="py-4 px-6 text-gray-900">
                {new Date(patient.lastVisit).toLocaleDateString()}
              </td>
              <td className="py-4 px-6 text-gray-900">
                {patient.diagnosis}
              </td>
              <td className="py-4 px-6">
                {patient.bloodType ? (
                  <span className="inline-block px-2 py-1 bg-red-100 text-red-800 rounded text-sm font-medium">
                    {patient.bloodType}
                  </span>
                ) : (
                  <span className="text-gray-400 text-sm">Not specified</span>
                )}
              </td>
              <td className="py-4 px-6">
                <div className="flex items-center space-x-2">
                  <button className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center hover:bg-blue-200 transition-colors">
                    <i className="ri-eye-line text-blue-600 text-sm"></i>
                  </button>
                  <button className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center hover:bg-green-200 transition-colors">
                    <i className="ri-edit-line text-green-600 text-sm"></i>
                  </button>
                  <button className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center hover:bg-red-200 transition-colors">
                    <i className="ri-delete-bin-line text-red-600 text-sm"></i>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {filteredPatients.length === 0 && (
        <div className="text-center py-12">
          <i className="ri-user-search-line text-4xl text-gray-400 mb-4"></i>
          <p className="text-gray-600">No patients found matching your criteria</p>
        </div>
      )}
    </div>
  );
}
