'use client';

import { useState } from 'react';

interface AppointmentCalendarProps {
  selectedDate: string;
  onDateSelect: (date: string) => void;
}

export default function AppointmentCalendar({ selectedDate, onDateSelect }: AppointmentCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  
  const appointments = [
    { id: 1, time: '09:00', patient: 'John Smith', doctor: 'Dr. Johnson', type: 'Consultation' },
    { id: 2, time: '10:30', patient: 'Sarah Davis', doctor: 'Dr. Williams', type: 'Follow-up' },
    { id: 3, time: '14:00', patient: 'Mike Wilson', doctor: 'Dr. Brown', type: 'Check-up' },
    { id: 4, time: '15:30', patient: 'Emma Jones', doctor: 'Dr. Johnson', type: 'Surgery' },
    { id: 5, time: '16:45', patient: 'David Lee', doctor: 'Dr. Garcia', type: 'Consultation' }
  ];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev);
      if (direction === 'prev') {
        newMonth.setMonth(prev.getMonth() - 1);
      } else {
        newMonth.setMonth(prev.getMonth() + 1);
      }
      return newMonth;
    });
  };

  const formatDate = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const isToday = (date: Date | null) => {
    if (!date) return false;
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date: Date | null) => {
    if (!date) return false;
    return formatDate(date) === selectedDate;
  };

  const hasAppointments = (date: Date | null) => {
    if (!date) return false;
    return Math.random() > 0.7;
  };

  const days = getDaysInMonth(currentMonth);
  const monthYear = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <div className="xl:col-span-2 bg-white rounded-xl shadow-md border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">{monthYear}</h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => navigateMonth('prev')}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
              >
                <i className="ri-arrow-left-s-line text-gray-600"></i>
              </button>
              <button
                onClick={() => navigateMonth('next')}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
              >
                <i className="ri-arrow-right-s-line text-gray-600"></i>
              </button>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-7 gap-1 mb-4">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="p-2 text-center text-sm font-medium text-gray-500">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {days.map((date, index) => (
              <div key={index} className="aspect-square">
                {date && (
                  <button
                    onClick={() => onDateSelect(formatDate(date))}
                    className={`w-full h-full p-1 rounded-lg text-sm font-medium transition-colors relative ${
                      isSelected(date)
                        ? 'bg-blue-600 text-white'
                        : isToday(date)
                        ? 'bg-blue-100 text-blue-600'
                        : 'hover:bg-gray-100 text-gray-900'
                    }`}
                  >
                    {date.getDate()}
                    {hasAppointments(date) && (
                      <div className={`absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 rounded-full ${
                        isSelected(date) ? 'bg-white' : 'bg-blue-600'
                      }`}></div>
                    )}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">
            Appointments for {new Date(selectedDate).toLocaleDateString('en-US', { 
              month: 'long', 
              day: 'numeric',
              year: 'numeric'
            })}
          </h3>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            {appointments.map(appointment => (
              <div key={appointment.id} className="flex items-start space-x-3 p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors">
                <div className="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900">{appointment.time}</p>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      appointment.type === 'Surgery' 
                        ? 'bg-red-100 text-red-700'
                        : appointment.type === 'Follow-up'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {appointment.type}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{appointment.patient}</p>
                  <p className="text-xs text-gray-500">{appointment.doctor}</p>
                </div>
              </div>
            ))}
          </div>
          
          {appointments.length === 0 && (
            <div className="text-center py-8">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-calendar-2-line text-gray-400 text-xl"></i>
              </div>
              <p className="text-gray-500">No appointments scheduled for this date</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}