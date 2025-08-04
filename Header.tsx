
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const user = {
    name: 'Dr. Rajesh Kumar',
    email: 'rajesh.kumar@surecare.in',
    role: 'Administrator'
  };

  return (
    <header className="bg-white shadow-lg border-b border-blue-100">
      <div className="w-full px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <i className="ri-hospital-line text-white text-xl"></i>
            </div>
            <span className="font-['Pacifico'] text-2xl text-blue-800">SurthiCare</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap">
              Dashboard
            </Link>
            <Link href="/patients" className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap">
              Patients
            </Link>
            <Link href="/appointments" className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap">
              Appointments
            </Link>
            <Link href="/doctors" className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap">
              Doctors
            </Link>
            <Link href="/analytics" className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap">
              Analytics
            </Link>
            <Link href="/billing" className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap">
              Billing
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <div className="w-8 h-8 flex items-center justify-center">
              <i className="ri-notification-2-line text-gray-600 text-xl cursor-pointer hover:text-blue-600"></i>
            </div>
            <div className="relative">
              <div 
                className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-700 transition-colors"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
              >
                <i className="ri-user-line text-white text-sm"></i>
              </div>
              
              {isProfileOpen && (
                <div className="absolute right-0 top-12 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  <div className="p-4 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                        <i className="ri-user-line text-white text-lg"></i>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{user.name}</h4>
                        <p className="text-sm text-gray-600">{user.email}</p>
                        <p className="text-xs text-blue-600">{user.role}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="py-2">
                    <button className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors flex items-center space-x-3">
                      <i className="ri-user-settings-line text-gray-500"></i>
                      <span>Profile Settings</span>
                    </button>
                    <button className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors flex items-center space-x-3">
                      <i className="ri-settings-3-line text-gray-500"></i>
                      <span>Account Settings</span>
                    </button>
                    <button className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors flex items-center space-x-3">
                      <i className="ri-question-line text-gray-500"></i>
                      <span>Help & Support</span>
                    </button>
                  </div>
                  
                  <div className="border-t border-gray-100 py-2">
                    <button className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition-colors flex items-center space-x-3">
                      <i className="ri-logout-box-line text-red-500"></i>
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <button 
            className="md:hidden w-8 h-8 flex items-center justify-center"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className={`${isMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-gray-700 text-xl`}></i>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-4">
              <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">
                Dashboard
              </Link>
              <Link href="/patients" className="text-gray-700 hover:text-blue-600 transition-colors">
                Patients
              </Link>
              <Link href="/appointments" className="text-gray-700 hover:text-blue-600 transition-colors">
                Appointments
              </Link>
              <Link href="/doctors" className="text-gray-700 hover:text-blue-600 transition-colors">
                Doctors
              </Link>
              <Link href="/analytics" className="text-gray-700 hover:text-blue-600 transition-colors">
                Analytics
              </Link>
              <Link href="/billing" className="text-gray-700 hover:text-blue-600 transition-colors">
                Billing
              </Link>
              
              <div className="pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <i className="ri-user-line text-white"></i>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{user.name}</h4>
                    <p className="text-sm text-gray-600">{user.email}</p>
                  </div>
                </div>
                <button className="w-full text-left text-red-600 hover:text-red-700 transition-colors">
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {isProfileOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsProfileOpen(false)}
        ></div>
      )}
    </header>
  );
}
