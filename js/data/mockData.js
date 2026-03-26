import { uid } from '../lib/utils.js';

const today = new Date();
const daysAgo = n => new Date(today.getTime() - n * 86400000).toISOString();
const daysFromNow = n => new Date(today.getTime() + n * 86400000).toISOString().split('T')[0];
const minsAgo = n => new Date(today.getTime() - n * 60000).toISOString();
function hrsAgo(n) { return minsAgo(n * 60); }

export const mockDonors = [
  { id: uid(), name: 'Rahul Sharma', age: 28, bloodGroup: 'A+', city: 'Bengaluru', phone: '9876543210', lastDonationDate: daysAgo(100), availability: 'available', registeredAt: daysAgo(150), medicalNotes: '' },
  { id: uid(), name: 'Priya Patel', age: 34, bloodGroup: 'O+', city: 'Mumbai', phone: '9876543211', lastDonationDate: daysAgo(45), availability: 'unavailable', registeredAt: daysAgo(200), medicalNotes: '' },
  { id: uid(), name: 'Amit Kumar', age: 25, bloodGroup: 'B+', city: 'Delhi', phone: '9876543212', lastDonationDate: daysAgo(200), availability: 'available', registeredAt: daysAgo(250), medicalNotes: '' },
  { id: uid(), name: 'Sneha Reddy', age: 29, bloodGroup: 'AB+', city: 'Hyderabad', phone: '9876543213', lastDonationDate: '', availability: 'available', registeredAt: daysAgo(10), medicalNotes: '' },
  { id: uid(), name: 'Vikram Singh', age: 42, bloodGroup: 'O-', city: 'Bengaluru', phone: '9876543214', lastDonationDate: daysAgo(300), availability: 'available', registeredAt: daysAgo(350), medicalNotes: '' },
  { id: uid(), name: 'Neha Gupta', age: 31, bloodGroup: 'A-', city: 'Kolkata', phone: '9876543215', lastDonationDate: daysAgo(20), availability: 'unavailable', registeredAt: daysAgo(90), medicalNotes: '' },
  { id: uid(), name: 'Karan Desai', age: 38, bloodGroup: 'B-', city: 'Pune', phone: '9876543216', lastDonationDate: daysAgo(120), availability: 'available', registeredAt: daysAgo(160), medicalNotes: '' },
  { id: uid(), name: 'Pooja Joshi', age: 26, bloodGroup: 'AB-', city: 'Ahmedabad', phone: '9876543217', lastDonationDate: '', availability: 'available', registeredAt: daysAgo(5), medicalNotes: '' },
  { id: uid(), name: 'Ravi Verma', age: 45, bloodGroup: 'A+', city: 'Chennai', phone: '9876543218', lastDonationDate: daysAgo(400), availability: 'available', registeredAt: daysAgo(420), medicalNotes: '' },
  { id: uid(), name: 'Anjali Nair', age: 27, bloodGroup: 'O+', city: 'Bengaluru', phone: '9876543219', lastDonationDate: daysAgo(70), availability: 'available', registeredAt: daysAgo(100), medicalNotes: '' },
  { id: uid(), name: 'Suresh Pillai', age: 50, bloodGroup: 'B+', city: 'Mumbai', phone: '8876543210', lastDonationDate: daysAgo(15), availability: 'unavailable', registeredAt: daysAgo(120), medicalNotes: '' },
  { id: uid(), name: 'Ritu Menon', age: 30, bloodGroup: 'A+', city: 'Delhi', phone: '8876543211', lastDonationDate: daysAgo(80), availability: 'available', registeredAt: daysAgo(90), medicalNotes: '' },
  { id: uid(), name: 'Arjun Das', age: 33, bloodGroup: 'O-', city: 'Hyderabad', phone: '8876543212', lastDonationDate: daysAgo(250), availability: 'available', registeredAt: daysAgo(260), medicalNotes: '' },
  { id: uid(), name: 'Kavita Rao', age: 29, bloodGroup: 'AB+', city: 'Pune', phone: '8876543213', lastDonationDate: daysAgo(60), availability: 'available', registeredAt: daysAgo(70), medicalNotes: '' },
  { id: uid(), name: 'Manoj Tiwari', age: 41, bloodGroup: 'B-', city: 'Kolkata', phone: '8876543214', lastDonationDate: daysAgo(50), availability: 'unavailable', registeredAt: daysAgo(200), medicalNotes: '' },
  { id: uid(), name: 'Deepa Iyer', age: 35, bloodGroup: 'A-', city: 'Chennai', phone: '8876543215', lastDonationDate: daysAgo(180), availability: 'available', registeredAt: daysAgo(190), medicalNotes: '' },
  { id: uid(), name: 'Naveen Reddy', age: 28, bloodGroup: 'O+', city: 'Ahmedabad', phone: '8876543216', lastDonationDate: '', availability: 'available', registeredAt: daysAgo(2), medicalNotes: '' },
  { id: uid(), name: 'Anita Bose', age: 36, bloodGroup: 'AB-', city: 'Bengaluru', phone: '8876543217', lastDonationDate: daysAgo(90), availability: 'available', registeredAt: daysAgo(95), medicalNotes: '' },
  { id: uid(), name: 'Rajeev Bhatia', age: 48, bloodGroup: 'A+', city: 'Mumbai', phone: '8876543218', lastDonationDate: daysAgo(30), availability: 'unavailable', registeredAt: daysAgo(300), medicalNotes: '' },
  { id: uid(), name: 'Gauri Shinde', age: 32, bloodGroup: 'B+', city: 'Pune', phone: '8876543219', lastDonationDate: daysAgo(110), availability: 'available', registeredAt: daysAgo(150), medicalNotes: '' }
];

export const mockRequests = [
  { id: uid(), patientName: 'Sanjay Dutt', bloodGroup: 'O+', city: 'Bengaluru', hospital: 'Apollo Hospital', unitsRequired: 2, phone: '9988776655', urgency: 'critical', notes: 'Accident case, needed immediately', status: 'pending', submittedAt: minsAgo(15) },
  { id: uid(), patientName: 'Meera Rajput', bloodGroup: 'A-', city: 'Mumbai', hospital: 'Lilavati Hospital', unitsRequired: 1, phone: '9988776656', urgency: 'urgent', notes: 'Upcoming surgery', status: 'pending', submittedAt: hrsAgo(2) },
  { id: uid(), patientName: 'Nitin Gadkari', bloodGroup: 'B+', city: 'Delhi', hospital: 'AIIMS', unitsRequired: 3, phone: '9988776657', urgency: 'normal', notes: '', status: 'pending', submittedAt: daysAgo(1) },
  { id: uid(), patientName: 'Sunita Williams', bloodGroup: 'AB+', city: 'Chennai', hospital: 'Fortis', unitsRequired: 1, phone: '9988776658', urgency: 'critical', notes: 'Bleeding heavily', status: 'pending', submittedAt: minsAgo(45) },
  { id: uid(), patientName: 'Rajesh Khanna', bloodGroup: 'O-', city: 'Pune', hospital: 'Ruby Hall Clinic', unitsRequired: 2, phone: '9988776659', urgency: 'urgent', notes: 'Requirement in 12 hours', status: 'pending', submittedAt: hrsAgo(5) },
  { id: uid(), patientName: 'Smriti Irani', bloodGroup: 'A+', city: 'Ahmedabad', hospital: 'Zydus', unitsRequired: 1, phone: '9988776660', urgency: 'normal', notes: '', status: 'fulfilled', submittedAt: daysAgo(2) },
  { id: uid(), patientName: 'Alok Nath', bloodGroup: 'B-', city: 'Hyderabad', hospital: 'Care Hospital', unitsRequired: 2, phone: '9988776661', urgency: 'normal', notes: 'Routine checkup requirement', status: 'pending', submittedAt: hrsAgo(10) },
  { id: uid(), patientName: 'Kajal Aggarwal', bloodGroup: 'AB-', city: 'Bengaluru', hospital: 'Manipal', unitsRequired: 1, phone: '9988776662', urgency: 'urgent', notes: 'Planned delivery', status: 'pending', submittedAt: hrsAgo(1) },
  { id: uid(), patientName: 'Randeep Hooda', bloodGroup: 'O+', city: 'Kolkata', hospital: 'AMRI', unitsRequired: 4, phone: '9988776663', urgency: 'critical', notes: 'Severe trauma', status: 'pending', submittedAt: minsAgo(5) },
  { id: uid(), patientName: 'Bhumi Pednekar', bloodGroup: 'A+', city: 'Delhi', hospital: 'Max Hospital', unitsRequired: 2, phone: '9988776664', urgency: 'normal', notes: '', status: 'fulfilled', submittedAt: daysAgo(3) }
];

export const mockBloodBanks = [
  { id: uid(), name: 'Lions Blood Bank', city: 'Bengaluru', address: '123 MG Road, Bengaluru', phone: '080-12345678', operatingHours: 'Open 24/7', availableGroups: ['A+', 'O+', 'B+', 'AB+'], status: 'open' },
  { id: uid(), name: 'Rotary Blood Centre', city: 'Mumbai', address: '45 Bandra West, Mumbai', phone: '022-87654321', operatingHours: '09:00 - 18:00', availableGroups: ['A-', 'O-', 'B-', 'AB-'], status: '' },
  { id: uid(), name: 'Red Cross Society', city: 'Delhi', address: '78 Connaught Place, Delhi', phone: '011-23456789', operatingHours: 'Open 24/7', availableGroups: ['A+', 'A-', 'O+', 'O-', 'B+', 'B-'], status: 'open' },
  { id: uid(), name: 'Sanjeevani Blood Bank', city: 'Chennai', address: '90 T Nagar, Chennai', phone: '044-34567890', operatingHours: '08:00 - 20:00', availableGroups: ['A+', 'B+', 'O+'], status: '' },
  { id: uid(), name: 'Jeevan Raksha', city: 'Hyderabad', address: '12 Banjara Hills, Hyderabad', phone: '040-45678901', operatingHours: 'Open 24/7', availableGroups: ['O+', 'O-'], status: 'open' },
  { id: uid(), name: 'LifeCare Blood Bank', city: 'Pune', address: '34 Koregaon Park, Pune', phone: '020-56789012', operatingHours: '10:00 - 17:00', availableGroups: ['A+', 'B+', 'AB+'], status: '' },
  { id: uid(), name: 'Hope Blood Centre', city: 'Kolkata', address: '56 Salt Lake, Kolkata', phone: '033-67890123', operatingHours: '09:00 - 21:00', availableGroups: ['A+', 'O+', 'B+', 'AB+', 'A-', 'O-', 'B-', 'AB-'], status: 'open' },
  { id: uid(), name: 'City Blood Bank', city: 'Ahmedabad', address: '78 SG Highway, Ahmedabad', phone: '079-78901234', operatingHours: '09:00 - 18:00', availableGroups: ['O+', 'B+'], status: '' }
];

export const mockCamps = [
  { id: uid(), name: 'World Blood Donor Day Camp', city: 'Bengaluru', organiser: 'Rotary Club', date: daysFromNow(5), startTime: '09:00', endTime: '16:00', expectedDonors: 500, status: 'upcoming' },
  { id: uid(), name: 'Corporate Life Savers', city: 'Mumbai', organiser: 'Infosys Foundation', date: daysFromNow(15), startTime: '10:00', endTime: '17:00', expectedDonors: 300, status: 'upcoming' },
  { id: uid(), name: 'Mega Blood Donation Drive', city: 'Delhi', organiser: 'Red Cross', date: daysFromNow(0), startTime: '08:00', endTime: '18:00', expectedDonors: 1000, status: 'ongoing' },
  { id: uid(), name: 'Youth For Life Camp', city: 'Pune', organiser: 'Lions Club', date: daysFromNow(0), startTime: '09:00', endTime: '15:00', expectedDonors: 200, status: 'ongoing' },
  { id: uid(), name: 'College Blood Drive', city: 'Chennai', organiser: 'IIT Madras', date: daysFromNow(-10), startTime: '09:00', endTime: '16:00', expectedDonors: 400, status: 'past' },
  { id: uid(), name: 'Community Care Camp', city: 'Hyderabad', organiser: 'Local Panchayat', date: daysFromNow(-30), startTime: '10:00', endTime: '14:00', expectedDonors: 150, status: 'past' }
];

export const mockFeedback = [
  { id: uid(), name: 'Rohan Gupta', email: 'rohan@example.com', experienceType: 'donated', rating: 5, message: 'Excellent facility and very cooperative staff. The whole process took just 30 minutes!', consentToPublish: true, submittedAt: daysAgo(2) },
  { id: uid(), name: 'Megha Shah', email: 'megha@example.com', experienceType: 'found_donor', rating: 5, message: 'Found a rare O- donor within 2 hours. This platform is a lifesaver. God bless the team!', consentToPublish: true, submittedAt: daysAgo(5) },
  { id: uid(), name: 'Aman Verma', email: 'aman@example.com', experienceType: 'attended_camp', rating: 4, message: 'The camp in Pune was well organized. Waiting area could be slightly bigger.', consentToPublish: true, submittedAt: daysAgo(12) },
  { id: uid(), name: 'Priya D', email: 'priya@example.com', experienceType: 'received', rating: 4, message: 'Got the required AB+ blood units during my surgery. Quick response from donors.', consentToPublish: true, submittedAt: daysAgo(20) },
  { id: uid(), name: 'Karthik S', email: 'karthik@example.com', experienceType: 'donated', rating: 4, message: 'Good experience overall. Only issue was slight delay in getting the medical checkup done.', consentToPublish: true, submittedAt: daysAgo(25) },
  { id: uid(), name: 'Swati R', email: 'swati@example.com', experienceType: 'general', rating: 3, message: 'The app is useful, but the map feature for blood banks sometimes doesn\'t load fast.', consentToPublish: true, submittedAt: daysAgo(30) },
  { id: uid(), name: 'Varun T', email: 'varun@example.com', experienceType: 'attended_camp', rating: 3, message: 'Crowded camp, had to wait 2 hours. Please manage slots properly.', consentToPublish: false, submittedAt: daysAgo(35) },
  { id: uid(), name: 'Navya K', email: 'navya@example.com', experienceType: 'found_donor', rating: 2, message: 'A donor agreed but backed out at the last minute. The matching algorithm is good but people should be responsible.', consentToPublish: true, submittedAt: daysAgo(40) }
];

export const mockStats = {
  totalDonors: 24318,
  totalRequests: 5821,
  criticalRequests: 3,
  campsThisMonth: 7,
  monthlyDonations: [
    { month: 'Oct', units: 1240 },
    { month: 'Nov', units: 1560 },
    { month: 'Dec', units: 980 },
    { month: 'Jan', units: 1820 },
    { month: 'Feb', units: 2100 },
    { month: 'Mar', units: 1750 },
  ],
  bloodGroupDistribution: [
    { group: 'O+',  count: 6200 },
    { group: 'A+',  count: 5100 },
    { group: 'B+',  count: 4800 },
    { group: 'AB+', count: 2100 },
    { group: 'O-',  count: 2300 },
    { group: 'A-',  count: 1900 },
    { group: 'B-',  count: 1200 },
    { group: 'AB-', count: 718  },
  ]
};
