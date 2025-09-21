import React from 'react';
import { 
  Briefcase, 
  Users, 
  Calendar, 
  TrendingUp,
  Clock,
  Award,
  ChevronRight,
  MoreHorizontal
} from 'lucide-react';
import { stats, jobs, candidates, interviews } from '../data/mockData';

const Dashboard: React.FC = () => {
  const statCards = [
    { title: 'Tổng việc làm', value: stats.totalJobs, icon: Briefcase, color: 'bg-blue-500', change: '+12%' },
    { title: 'Việc làm đang tuyển', value: stats.activeJobs, icon: TrendingUp, color: 'bg-green-500', change: '+8%' },
    { title: 'Tổng ứng viên', value: stats.totalCandidates, icon: Users, color: 'bg-purple-500', change: '+24%' },
    { title: 'Phỏng vấn hôm nay', value: stats.todayInterviews, icon: Calendar, color: 'bg-orange-500', change: '0%' },
  ];

  const recentJobs = jobs.slice(0, 3);
  const recentCandidates = candidates.slice(0, 3);
  const upcomingInterviews = interviews.filter(interview => interview.status === 'scheduled').slice(0, 3);

  const getStatusColor = (status: string) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      paused: 'bg-yellow-100 text-yellow-800',
      closed: 'bg-gray-100 text-gray-800',
      applied: 'bg-blue-100 text-blue-800',
      screening: 'bg-purple-100 text-purple-800',
      interview: 'bg-orange-100 text-orange-800',
      offer: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
      hired: 'bg-emerald-100 text-emerald-800',
      scheduled: 'bg-blue-100 text-blue-800'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-green-600 mt-1">{stat.change} so với tháng trước</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Jobs */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Việc làm gần đây</h3>
              <button className="text-blue-600 hover:text-blue-700 font-medium">
                Xem tất cả
              </button>
            </div>
          </div>
          <div className="p-6 space-y-4">
            {recentJobs.map((job) => (
              <div key={job.id} className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{job.title}</h4>
                  <p className="text-sm text-gray-600">{job.department} • {job.location}</p>
                  <p className="text-sm text-gray-500">{job.applicantCount} ứng viên</p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(job.status)}`}>
                    {job.status}
                  </span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Candidates */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Ứng viên gần đây</h3>
              <button className="text-blue-600 hover:text-blue-700 font-medium">
                Xem tất cả
              </button>
            </div>
          </div>
          <div className="p-6 space-y-4">
            {recentCandidates.map((candidate) => (
              <div key={candidate.id} className="flex items-center space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
                <img
                  src={candidate.avatar || 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'}
                  alt={candidate.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{candidate.name}</h4>
                  <p className="text-sm text-gray-600">{candidate.position}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(candidate.status)}`}>
                  {candidate.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Interviews */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Phỏng vấn sắp tới</h3>
              <button className="text-blue-600 hover:text-blue-700 font-medium">
                Xem tất cả
              </button>
            </div>
          </div>
          <div className="p-6 space-y-4">
            {upcomingInterviews.map((interview) => (
              <div key={interview.id} className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{interview.candidateName}</h4>
                  <p className="text-sm text-gray-600">{interview.jobTitle}</p>
                  <div className="flex items-center text-sm text-gray-500 mt-1">
                    <Calendar className="w-4 h-4 mr-1" />
                    {interview.date} at {interview.time}
                  </div>
                </div>
                <button className="p-2 rounded-lg hover:bg-gray-200 transition-colors">
                  <MoreHorizontal className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Chỉ số tuyển dụng</h3>
            <Clock className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Thời gian tuyển dụng trung bình</span>
              <span className="font-semibold">{stats.avgTimeToHire} ngày</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tuyển dụng hàng tháng</span>
              <span className="font-semibold">{stats.monthlyHires}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tỷ lệ thành công</span>
              <span className="font-semibold text-green-600">78%</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Phòng ban hàng đầu</h3>
            <Award className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Kỹ thuật</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
                <span className="text-sm font-medium">85%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Thiết kế</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '72%' }}></div>
                </div>
                <span className="text-sm font-medium">72%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Marketing</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '64%' }}></div>
                </div>
                <span className="text-sm font-medium">64%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;