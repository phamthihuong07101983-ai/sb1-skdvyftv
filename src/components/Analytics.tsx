import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Target,
  Clock,
  Award,
  BarChart3,
  PieChart
} from 'lucide-react';

const Analytics: React.FC = () => {
  const metrics = [
    {
      title: 'Tổng đơn ứng tuyển',
      value: '1,234',
      change: '+12%',
      changeType: 'increase',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      title: 'Tỷ lệ chuyển đổi',
      value: '24%',
      change: '+3%',
      changeType: 'increase',
      icon: Target,
      color: 'bg-green-500'
    },
    {
      title: 'Thời gian tuyển dụng TB',
      value: '18 ngày',
      change: '-2 ngày',
      changeType: 'decrease',
      icon: Clock,
      color: 'bg-orange-500'
    },
    {
      title: 'Tỷ lệ thành công',
      value: '78%',
      change: '+5%',
      changeType: 'increase',
      icon: Award,
      color: 'bg-purple-500'
    }
  ];

  const departmentData = [
    { name: 'Kỹ thuật', applications: 456, hires: 23, rate: '5.0%' },
    { name: 'Thiết kế', applications: 234, hires: 12, rate: '5.1%' },
    { name: 'Marketing', applications: 189, hires: 8, rate: '4.2%' },
    { name: 'Bán hàng', applications: 167, hires: 15, rate: '9.0%' },
    { name: 'Sản phẩm', applications: 123, hires: 7, rate: '5.7%' },
    { name: 'Vận hành', applications: 65, hires: 4, rate: '6.2%' }
  ];

  const monthlyData = [
    { month: 'Jan', applications: 120, hires: 8 },
    { month: 'Feb', applications: 150, hires: 12 },
    { month: 'Mar', applications: 180, hires: 15 },
    { month: 'Apr', applications: 200, hires: 18 },
    { month: 'May', applications: 170, hires: 14 },
    { month: 'Jun', applications: 190, hires: 16 }
  ];

  const sourceData = [
    { source: 'Trang tuyển dụng', percentage: 35, color: 'bg-blue-500' },
    { source: 'Website công ty', percentage: 28, color: 'bg-green-500' },
    { source: 'Giới thiệu', percentage: 22, color: 'bg-purple-500' },
    { source: 'Mạng xã hội', percentage: 15, color: 'bg-orange-500' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Thống kê & Báo cáo</h1>
          <p className="text-gray-600">Theo dõi hiệu suất tuyển dụng và các chỉ số quan trọng</p>
        </div>
        <div className="flex gap-3">
          <select className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
            <option>30 ngày qua</option>
            <option>3 tháng qua</option>
            <option>6 tháng qua</option>
            <option>Năm qua</option>
          </select>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Xuất báo cáo
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          const isIncrease = metric.changeType === 'increase';
          
          return (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${metric.color}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className={`flex items-center text-sm ${
                  isIncrease ? 'text-green-600' : 'text-red-600'
                }`}>
                  {isIncrease ? (
                    <TrendingUp className="w-4 h-4 mr-1" />
                  ) : (
                    <TrendingDown className="w-4 h-4 mr-1" />
                  )}
                  {metric.change}
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">{metric.title}</p>
                <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trends */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Xu hướng hàng tháng</h3>
            <BarChart3 className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {monthlyData.map((data, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600 w-12">{data.month}</span>
                <div className="flex-1 mx-4">
                  <div className="flex space-x-1">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full" 
                        style={{ width: `${(data.applications / 200) * 100}%` }}
                      ></div>
                    </div>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full" 
                        style={{ width: `${(data.hires / 18) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
                <div className="text-right text-sm">
                  <div className="text-blue-600 font-medium">{data.applications}</div>
                  <div className="text-green-600 font-medium">{data.hires}</div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center space-x-6 mt-6 pt-4 border-t">
            <div className="flex items-center text-sm">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
              Đơn ứng tuyển
            </div>
            <div className="flex items-center text-sm">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              Tuyển dụng
            </div>
          </div>
        </div>

        {/* Application Sources */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Nguồn ứng tuyển</h3>
            <PieChart className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {sourceData.map((source, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center flex-1">
                  <div className={`w-4 h-4 rounded ${source.color} mr-3`}></div>
                  <span className="text-sm font-medium text-gray-700">{source.source}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${source.color}`}
                      style={{ width: `${source.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold text-gray-900 w-10 text-right">
                    {source.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Department Performance */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Hiệu suất phòng ban</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Phòng ban
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Đơn ứng tuyển
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tuyển dụng
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tỷ lệ thành công
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hiệu suất
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {departmentData.map((dept, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{dept.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                    {dept.applications}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                    {dept.hires}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-green-600 font-medium">{dept.rate}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full" 
                        style={{ width: `${parseFloat(dept.rate) * 10}%` }}
                      ></div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Additional Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Việc làm hiệu suất cao</h3>
          <div className="space-y-3">
            {[
              { title: 'Lập trình viên Frontend Senior', applications: 45 },
              { title: 'Thiết kế sản phẩm', applications: 38 },
              { title: 'Lập trình viên Backend', applications: 31 }
            ].map((job, index) => (
              <div key={index} className="flex justify-between">
                <span className="text-sm text-gray-600">{job.title}</span>
                <span className="text-sm font-medium text-gray-900">{job.applications}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Hoàn thành phỏng vấn</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Đã lên lịch</span>
              <span className="text-sm font-medium text-blue-600">24</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Đã hoàn thành</span>
              <span className="text-sm font-medium text-green-600">18</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Vắng mặt</span>
              <span className="text-sm font-medium text-red-600">3</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Thống kê nhanh</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Nhà tuyển dụng hoạt động</span>
              <span className="text-sm font-medium text-gray-900">8</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">TB phỏng vấn/tuyển dụng</span>
              <span className="text-sm font-medium text-gray-900">3.2</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Chi phí mỗi lần tuyển</span>
              <span className="text-sm font-medium text-gray-900">2.400$</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;