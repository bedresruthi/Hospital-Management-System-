'use client';

interface StatsCardProps {
  title: string;
  value: string;
  icon: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  bgColor: string;
}

export default function StatsCard({ 
  title, 
  value, 
  icon, 
  change, 
  changeType = 'neutral',
  bgColor 
}: StatsCardProps) {
  const changeColor = changeType === 'positive' ? 'text-green-600' : 
                     changeType === 'negative' ? 'text-red-600' : 'text-gray-600';

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          {change && (
            <p className={`text-sm mt-2 ${changeColor}`}>
              {changeType === 'positive' && '+'}
              {change}
            </p>
          )}
        </div>
        <div className={`w-12 h-12 ${bgColor} rounded-lg flex items-center justify-center`}>
          <i className={`${icon} text-white text-xl`}></i>
        </div>
      </div>
    </div>
  );
}