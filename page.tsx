
'use client';

import Header from '@/components/Header';
import PatientList from './PatientList';
import AddPatientModal from './AddPatientModal';
import { useState } from 'react';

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

export default function PatientsPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  
  // Initialize with existing patients
  const [patients, setPatients] = useState<Patient[]>([
    {
      id: 1,
      name: 'Priya Sharma',
      age: 34,
      gender: 'Female',
      phone: '+91 98765 43210',
      email: 'priya.sharma@gmail.com',
      status: 'active',
      lastVisit: '2024-01-15',
      diagnosis: 'Hypertension',
      address: 'Mumbai, Maharashtra',
      bloodType: 'B+'
    },
    {
      id: 2,
      name: 'Amit Singh',
      age: 45,
      gender: 'Male',
      phone: '+91 87654 32109',
      email: 'amit.singh@yahoo.com',
      status: 'critical',
      lastVisit: '2024-01-14',
      diagnosis: 'Cardiac Arrhythmia',
      address: 'Delhi',
      bloodType: 'A+'
    },
    {
      id: 3,
      name: 'Kavya Reddy',
      age: 28,
      gender: 'Female',
      phone: '+91 76543 21098',
      email: 'kavya.reddy@hotmail.com',
      status: 'active',
      lastVisit: '2024-01-12',
      diagnosis: 'Diabetes Type 2',
      address: 'Hyderabad, Telangana',
      bloodType: 'O+'
    },
    {
      id: 4,
      name: 'Rohit Agarwal',
      age: 52,
      gender: 'Male',
      phone: '+91 65432 10987',
      email: 'rohit.agarwal@gmail.com',
      status: 'inactive',
      lastVisit: '2023-12-20',
      diagnosis: 'Arthritis',
      address: 'Pune, Maharashtra',
      bloodType: 'AB+'
    },
    {
      id: 5,
      name: 'Anita Verma',
      age: 39,
      gender: 'Female',
      phone: '+91 54321 09876',
      email: 'anita.verma@rediffmail.com',
      status: 'active',
      lastVisit: '2024-01-13',
      diagnosis: 'Migraine',
      address: 'Chennai, Tamil Nadu',
      bloodType: 'A-'
    },
    {
      id: 6,
      name: 'Suresh Gupta',
      age: 61,
      gender: 'Male',
      phone: '+91 43210 98765',
      email: 'suresh.gupta@outlook.com',
      status: 'active',
      lastVisit: '2024-01-16',
      diagnosis: 'Hypertension',
      address: 'Kolkata, West Bengal',
      bloodType: 'B-'
    },
    {
      id: 7,
      name: 'Meera Patel',
      age: 29,
      gender: 'Female',
      phone: '+91 32109 87654',
      email: 'meera.patel@gmail.com',
      status: 'critical',
      lastVisit: '2024-01-17',
      diagnosis: 'Asthma',
      address: 'Ahmedabad, Gujarat',
      bloodType: 'O-'
    }
  ]);

  const addNewPatient = (patientData: any) => {
    const newPatient: Patient = {
      id: Math.max(...patients.map(p => p.id), 0) + 1,
      name: `${patientData.firstName} ${patientData.lastName}`,
      age: parseInt(patientData.age),
      gender: patientData.gender,
      phone: patientData.phone,
      email: patientData.email,
      status: 'active',
      lastVisit: new Date().toISOString().split('T')[0],
      diagnosis: 'Initial Consultation',
      address: patientData.address,
      emergencyContact: patientData.emergencyContact,
      bloodType: patientData.bloodType,
      allergies: patientData.allergies,
      medicalHistory: patientData.medicalHistory
    };

    setPatients([...patients, newPatient]);
    setIsAddModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="w-full px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Patient Management</h1>
            <p className="text-gray-600 mt-2">Manage patient records and information</p>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap flex items-center space-x-2"
          >
            <i className="ri-user-add-line"></i>
            <span>Add Patient</span>
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-100 mb-6">
          <div className="p-6 border-b border-gray-100">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  <input
                    type="text"
                    placeholder="Search patients..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  />
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="critical">Critical</option>
                  </select>
                  <i className="ri-arrow-down-s-line absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"></i>
                </div>
                
                <button className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors">
                  <i className="ri-filter-line text-gray-600"></i>
                </button>
              </div>
            </div>
          </div>
          
          <PatientList 
            patients={patients} 
            searchTerm={searchTerm} 
            filterStatus={filterStatus} 
          />
        </div>
      </main>

      {isAddModalOpen && (
        <AddPatientModal 
          onClose={() => setIsAddModalOpen(false)} 
          onAddPatient={addNewPatient}
        />
      )}
    </div>
  );
}
