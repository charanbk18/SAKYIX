/**
 * SAKYIX Admin Data Store & Mock Data
 * Users, verifications, colleges, communities, reports, support tickets, events.
 */

export const adminStats = {
  totalRegisteredStudents: 48250,
  activeUsers: 39400,
  inactiveUsers: 8850,
  pendingVerifications: 142,
  reportedAccounts: 8,
  totalColleges: 650,
  activeCommunities: 28,
  openSupportTickets: 19
};

export const adminUsersList = [
  { id: 'usr_1', name: 'Charan B K', email: 'aarav.sharma@sakyix.edu', role: 'Student', college: 'AIIMS New Delhi', status: 'Active', joined: 'Jan 2025' },
  { id: 'usr_2', name: 'Dr. Sneha Roy', email: 'sneha.roy@aiims.edu', role: 'Mentor', college: 'AIIMS New Delhi', status: 'Active', joined: 'Feb 2025' },
  { id: 'usr_3', name: 'Karan Verma', email: 'karan.verma@iitb.ac.in', role: 'Student', college: 'IIT Bombay', status: 'Active', joined: 'Mar 2025' },
  { id: 'usr_4', name: 'Rohan Gupta', email: 'rohan.g@bits.ac.in', role: 'Student', college: 'BITS Pilani', status: 'Inactive', joined: 'Apr 2025' },
  { id: 'usr_5', name: 'Dr. Rajesh Kumar', email: 'rajesh.k@cmc.edu', role: 'Mentor', college: 'CMC Vellore', status: 'Active', joined: 'May 2025' }
];

export const pendingStudentVerifications = [
  { id: 'pv_1', name: 'Priya Nair', email: 'priya.n@iitd.ac.in', college: 'IIT Delhi', course: 'B.Tech CS', submitted: '2 hours ago', doc: 'College_ID_Card_Priya.pdf' },
  { id: 'pv_2', name: 'Aditya Rao', email: 'aditya.r@jipmer.edu', college: 'JIPMER Puducherry', course: 'MBBS', submitted: '5 hours ago', doc: 'Enrollment_Certificate_Aditya.pdf' }
];

export const pendingMentorVerifications = [
  { id: 'pm_1', name: 'Dr. Shweta Iyer', email: 'shweta.iyer@aiims.edu', institution: 'AIIMS Delhi', expertise: 'Pediatric Surgery', submitted: '1 day ago', doc: 'Medical_Council_License.pdf' }
];

export const adminColleges = [
  { id: 'col_1', name: 'AIIMS New Delhi', type: 'Medical', location: 'New Delhi', students: 4200, status: 'Verified' },
  { id: 'col_2', name: 'IIT Bombay', type: 'Engineering', location: 'Mumbai', students: 11500, status: 'Verified' },
  { id: 'col_3', name: 'IIT Delhi', type: 'Engineering', location: 'New Delhi', students: 10800, status: 'Verified' },
  { id: 'col_4', name: 'CMC Vellore', type: 'Medical', location: 'Vellore', students: 3100, status: 'Verified' }
];

export const adminCommunities = [
  { id: 'com_1', name: 'MBBS Students Hub', hub: 'Medical', members: 14200, status: 'Active' },
  { id: 'com_2', name: 'Computer Science & AI', hub: 'Engineering', members: 31000, status: 'Active' },
  { id: 'com_3', name: 'NEET UG & PG Prep', hub: 'Study', members: 28500, status: 'Active' },
  { id: 'com_4', name: 'Top Colleges Network', hub: 'University', members: 22000, status: 'Active' }
];

export const moderationReports = [
  { id: 'rep_1', target: 'User: SpamBot99', reporter: 'Aarav Sharma', reason: 'Unsolicited promotional messages', status: 'Pending Review', date: 'Yesterday' },
  { id: 'rep_2', target: 'Discussion: Inappropriate Exam Leak Link', reporter: 'Karan Verma', reason: 'Violation of academic integrity rules', status: 'Pending Review', date: '2 days ago' }
];

export const supportTickets = [
  { id: 'tkt_1', subject: 'Unable to upload college ID card document', user: 'Rohan Gupta', priority: 'High', status: 'Open', date: '3 hours ago' },
  { id: 'tkt_2', subject: 'Request for mentor badge verification status', user: 'Dr. Sneha Roy', priority: 'Medium', status: 'In Progress', date: '1 day ago' }
];

export const adminEvents = [
  { id: 'evt_1', title: 'Future of Neural Engineering & Brain-Computer Interfaces', date: 'Jan 15, 2026', time: '4:00 PM', registered: 450, status: 'Upcoming' },
  { id: 'evt_2', title: 'NEET PG 2026 High-Yield Strategy Webinar', date: 'Jan 22, 2026', time: '6:00 PM', registered: 1280, status: 'Upcoming' }
];
