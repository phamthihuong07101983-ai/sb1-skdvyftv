import { Job, Candidate, Interview, Stats } from '../types';

export const jobs: Job[] = [
  {
    id: '1',
    title: 'Lập trình viên Frontend Senior',
    department: 'Kỹ thuật',
    location: 'Ho Chi Minh City',
    type: 'full-time',
    status: 'active',
    salary: { min: 25000000, max: 40000000, currency: 'VND' },
    description: '<h2>Về vị trí này</h2><p>Chúng tôi đang tìm kiếm một <strong>Lập trình viên Frontend Senior</strong> để gia nhập đội ngũ kỹ thuật đang phát triển mạnh mẽ.</p><h3>Trách nhiệm chính:</h3><ul><li>Phát triển và duy trì các ứng dụng web hiện đại</li><li>Hợp tác chặt chẽ với team thiết kế và backend</li><li>Tối ưu hóa hiệu suất ứng dụng</li><li>Code review và mentoring junior developers</li></ul><h3>Quyền lợi:</h3><ul><li>Lương cạnh tranh + thưởng hiệu suất</li><li>Bảo hiểm sức khỏe cao cấp</li><li>Môi trường làm việc hiện đại</li><li>Cơ hội phát triển nghề nghiệp</li></ul>',
    requirements: ['React', 'TypeScript', 'Node.js', '3+ years experience'],
    postedDate: '2024-01-15',
    deadline: '2024-02-15',
    applicantCount: 24
  },
  {
    id: '2',
    title: 'Thiết kế sản phẩm',
    department: 'Thiết kế',
    location: 'Hanoi',
    type: 'full-time',
    status: 'active',
    salary: { min: 20000000, max: 35000000, currency: 'VND' },
    description: '<h2>Mô tả công việc</h2><p>Tham gia đội ngũ thiết kế để tạo ra những <em>trải nghiệm người dùng tuyệt vời</em> cho hàng triệu người dùng.</p><h3>Nhiệm vụ chính:</h3><ul><li>Thiết kế UI/UX cho web và mobile apps</li><li>Tạo wireframes, prototypes và mockups</li><li>Nghiên cứu người dùng và phân tích dữ liệu</li><li>Hợp tác với team phát triển</li></ul><p><strong>Đây là cơ hội tuyệt vời</strong> để phát triển sự nghiệp trong lĩnh vực thiết kế sản phẩm!</p>',
    requirements: ['Figma', 'UI/UX Design', 'Design Systems', '2+ years experience'],
    postedDate: '2024-01-20',
    deadline: '2024-02-20',
    applicantCount: 18
  },
  {
    id: '3',
    title: 'Lập trình viên Backend',
    department: 'Kỹ thuật',
    location: 'Da Nang',
    type: 'full-time',
    status: 'paused',
    salary: { min: 20000000, max: 32000000, currency: 'VND' },
    description: '<h2>Vị trí Backend Developer</h2><p>Xây dựng hệ thống backend và API có khả năng <strong>mở rộng cao</strong> phục vụ hàng triệu người dùng.</p><h3>Công việc bao gồm:</h3><ol><li>Thiết kế và phát triển RESTful APIs</li><li>Tối ưu hóa database và queries</li><li>Implement security best practices</li><li>Deploy và monitor production systems</li></ol><h3>Yêu cầu kỹ thuật:</h3><ul><li>Thành thạo Python/Django framework</li><li>Kinh nghiệm với PostgreSQL</li><li>Hiểu biết về cloud services (AWS/GCP)</li><li>Kinh nghiệm với Docker và CI/CD</li></ul>',
    requirements: ['Python', 'Django', 'PostgreSQL', '2+ years experience'],
    postedDate: '2024-01-10',
    deadline: '2024-02-10',
    applicantCount: 31
  }
];

export const candidates: Candidate[] = [
  {
    id: '1',
    name: 'Nguyen Van A',
    email: 'nguyenvana@email.com',
    phone: '+84 912 345 678',
    position: 'Senior Frontend Developer',
    jobId: '1',
    status: 'interview',
    resume: 'https://example.com/resume1.pdf',
    appliedDate: '2024-01-22',
    experience: 4,
    skills: ['React', 'TypeScript', 'Node.js', 'GraphQL'],
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    notes: 'Strong technical background, good communication skills'
  },
  {
    id: '2',
    name: 'Tran Thi B',
    email: 'tranthib@email.com',
    phone: '+84 987 654 321',
    position: 'Thiết kế sản phẩm',
    jobId: '2',
    status: 'screening',
    resume: 'https://example.com/resume2.pdf',
    appliedDate: '2024-01-25',
    experience: 3,
    skills: ['Figma', 'Sketch', 'Prototyping', 'User Research'],
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
  },
  {
    id: '3',
    name: 'Le Van C',
    email: 'levanc@email.com',
    phone: '+84 901 234 567',
    position: 'Lập trình viên Backend',
    jobId: '3',
    status: 'offer',
    resume: 'https://example.com/resume3.pdf',
    appliedDate: '2024-01-18',
    experience: 5,
    skills: ['Python', 'Django', 'PostgreSQL', 'AWS'],
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
  }
];

export const interviews: Interview[] = [
  {
    id: '1',
    candidateId: '1',
    candidateName: 'Nguyen Van A',
    jobTitle: 'Lập trình viên Frontend Senior',
    type: 'video',
    date: '2024-01-30',
    time: '14:00',
    interviewer: 'John Smith',
    status: 'scheduled'
  },
  {
    id: '2',
    candidateId: '2',
    candidateName: 'Tran Thi B',
    jobTitle: 'Thiết kế sản phẩm',
    type: 'onsite',
    date: '2024-01-31',
    time: '10:00',
    interviewer: 'Sarah Johnson',
    status: 'scheduled'
  }
];

export const stats: Stats = {
  totalJobs: 15,
  activeJobs: 8,
  totalCandidates: 147,
  todayInterviews: 3,
  monthlyHires: 12,
  avgTimeToHire: 18
};