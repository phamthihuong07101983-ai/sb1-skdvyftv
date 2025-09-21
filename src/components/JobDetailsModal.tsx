import React from 'react';
import { 
  X, 
  MapPin, 
  Calendar, 
  Users, 
  DollarSign, 
  Edit, 
  Trash2, 
  Play, 
  Pause,
  Archive,
  Share2,
  Copy
} from 'lucide-react';
import { Job } from '../types';

interface JobDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: Job;
  onEdit: () => void;
  onDelete: () => void;
  onStatusChange: (jobId: string, newStatus: 'active' | 'paused' | 'closed') => void;
}

const JobDetailsModal: React.FC<JobDetailsModalProps> = ({
  isOpen,
  onClose,
  job,
  onEdit,
  onDelete,
  onStatusChange
}) => {
  if (!isOpen) return null;

  const getStatusColor = (status: string) => {
    const colors = {
      active: 'bg-green-100 text-green-800 border-green-200',
      paused: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      closed: 'bg-gray-100 text-gray-800 border-gray-200'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getStatusText = (status: string) => {
    const statusMap = {
      active: 'Đang tuyển',
      paused: 'Tạm dừng',
      closed: 'Đã đóng'
    };
    return statusMap[status as keyof typeof statusMap] || status;
  };

  const getTypeText = (type: string) => {
    const typeMap = {
      'full-time': 'Toàn thời gian',
      'part-time': 'Bán thời gian',
      'contract': 'Hợp đồng',
      'internship': 'Thực tập'
    };
    return typeMap[type as keyof typeof typeMap] || type;
  };

  const formatSalary = (min: number, max: number, currency: string) => {
    const formatNumber = (num: number) => {
      if (currency === 'VND') {
        return (num / 1000000).toFixed(0) + 'M';
      }
      return num.toLocaleString();
    };
    return `${formatNumber(min)} - ${formatNumber(max)} ${currency === 'VND' ? 'VND' : currency}`;
  };

  const copyJobLink = () => {
    const jobUrl = `${window.location.origin}/jobs/${job.id}`;
    navigator.clipboard.writeText(jobUrl);
    // You could add a toast notification here
  };

  const shareJob = () => {
    if (navigator.share) {
      navigator.share({
        title: job.title,
        text: job.description,
        url: `${window.location.origin}/jobs/${job.id}`
      });
    } else {
      copyJobLink();
    }
  };

  const deadline = new Date(job.deadline);
  const today = new Date();
  const diffTime = deadline.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const isExpiringSoon = diffDays <= 7 && diffDays > 0;
  const isExpired = diffDays <= 0;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center space-x-3">
            <h2 className="text-xl font-semibold text-gray-900">{job.title}</h2>
            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(job.status)}`}>
              {getStatusText(job.status)}
            </span>
            {isExpiringSoon && (
              <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">
                Sắp hết hạn ({diffDays} ngày)
              </span>
            )}
            {isExpired && (
              <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">
                Đã hết hạn
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-4">
              <div className="flex items-center text-gray-600">
                <MapPin className="w-5 h-5 mr-2" />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Users className="w-5 h-5 mr-2" />
                <span>{job.applicantCount} ứng viên đã ứng tuyển</span>
              </div>
              <div className="flex items-center text-gray-600">
                <DollarSign className="w-5 h-5 mr-2" />
                <span>{formatSalary(job.salary.min, job.salary.max, job.salary.currency)}</span>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <span className="text-sm text-gray-500">Phòng ban:</span>
                <p className="font-medium">{job.department}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Loại hình:</span>
                <p className="font-medium">{getTypeText(job.type)}</p>
              </div>
              <div className="flex items-center text-gray-600">
                <Calendar className="w-5 h-5 mr-2" />
                <div>
                  <div className="text-sm">Đăng: {new Date(job.postedDate).toLocaleDateString('vi-VN')}</div>
                  <div className="text-sm">Hạn: {new Date(job.deadline).toLocaleDateString('vi-VN')}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Mô tả công việc</h3>
            <div className="prose max-w-none">
              <div 
                className="text-gray-700 job-description-content"
                dangerouslySetInnerHTML={{ __html: job.description }}
              />
            </div>
          </div>

          {/* Requirements */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Yêu cầu công việc</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {job.requirements.map((requirement, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  <span className="text-gray-700">{requirement}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{job.applicantCount}</div>
              <div className="text-sm text-blue-600">Tổng ứng viên</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {Math.floor(job.applicantCount * 0.3)}
              </div>
              <div className="text-sm text-green-600">Đã sàng lọc</div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {Math.floor(job.applicantCount * 0.1)}
              </div>
              <div className="text-sm text-purple-600">Đang phỏng vấn</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-6 border-t">
            <button
              onClick={onEdit}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Edit className="w-4 h-4 mr-2" />
              Chỉnh sửa
            </button>

            {job.status === 'active' ? (
              <button
                onClick={() => onStatusChange(job.id, 'paused')}
                className="inline-flex items-center px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
              >
                <Pause className="w-4 h-4 mr-2" />
                Tạm dừng
              </button>
            ) : job.status === 'paused' ? (
              <button
                onClick={() => onStatusChange(job.id, 'active')}
                className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Play className="w-4 h-4 mr-2" />
                Kích hoạt
              </button>
            ) : null}

            {job.status !== 'closed' && (
              <button
                onClick={() => onStatusChange(job.id, 'closed')}
                className="inline-flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                <Archive className="w-4 h-4 mr-2" />
                Đóng tuyển dụng
              </button>
            )}

            <button
              onClick={shareJob}
              className="inline-flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Chia sẻ
            </button>

            <button
              onClick={copyJobLink}
              className="inline-flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Copy className="w-4 h-4 mr-2" />
              Sao chép link
            </button>

            <button
              onClick={onDelete}
              className="inline-flex items-center px-4 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors ml-auto"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Xóa việc làm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetailsModal;