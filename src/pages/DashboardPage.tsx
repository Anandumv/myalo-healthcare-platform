import React, { useState } from 'react';
import { 
  Calendar, 
  MessageCircle, 
  FileText, 
  User, 
  Settings, 
  Bell, 
  Phone, 
  Video,
  Clock,
  CheckCircle,
  AlertCircle,
  Heart,
  Brain,
  Activity,
  Pill,
  Download,
  Plus
} from 'lucide-react';
import Button from '../components/Button';
import Navbar from '../components/Navbar';
import Logo from '../components/Logo';

const DashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const upcomingAppointments = [
    {
      id: 1,
      type: 'Video Consultation',
      provider: 'Dr. Sarah Thompson',
      date: '2025-01-10',
      time: '2:00 PM',
      status: 'confirmed'
    },
    {
      id: 2,
      type: 'Follow-up Call',
      provider: 'Dr. Michael Chen',
      date: '2025-01-15',
      time: '10:30 AM',
      status: 'pending'
    }
  ];

  const recentMessages = [
    {
      id: 1,
      from: 'Dr. Sarah Thompson',
      subject: 'Medication Adjustment',
      preview: 'Based on our last session, I\'d like to discuss adjusting your dosage...',
      time: '2 hours ago',
      unread: true
    },
    {
      id: 2,
      from: 'Care Team',
      subject: 'Appointment Reminder',
      preview: 'Your upcoming appointment is scheduled for tomorrow at 2:00 PM...',
      time: '1 day ago',
      unread: false
    }
  ];

  const medications = [
    {
      id: 1,
      name: 'Sertraline',
      dosage: '50mg',
      frequency: 'Once daily',
      nextRefill: '2025-01-20',
      status: 'active'
    },
    {
      id: 2,
      name: 'Methylphenidate',
      dosage: '10mg',
      frequency: 'Twice daily',
      nextRefill: '2025-01-25',
      status: 'active'
    }
  ];

  const assessmentScores = [
    { name: 'Depression (PHQ-9)', score: 8, date: '2025-01-05', trend: 'improving' },
    { name: 'Anxiety (GAD-7)', score: 12, date: '2025-01-05', trend: 'stable' },
    { name: 'ADHD (ASRS)', score: 15, date: '2025-01-05', trend: 'improving' }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-logo-gradient rounded-xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Welcome back, Sarah!</h2>
        <p className="text-white/90">Your next appointment is in 2 days. How are you feeling today?</p>
        <div className="flex gap-3 mt-4">
          <Button className="bg-white text-secondary-500 hover:bg-gray-100">
            Quick Check-in
          </Button>
          <Button variant="outline" className="border-white text-white hover:bg-white/10">
            Message Provider
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Days Since Last Session</p>
              <p className="text-2xl font-bold text-gray-800">5</p>
            </div>
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
              <Calendar className="text-primary-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Mood Trend</p>
              <p className="text-2xl font-bold text-green-600">Improving</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Heart className="text-green-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Active Medications</p>
              <p className="text-2xl font-bold text-gray-800">2</p>
            </div>
            <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center">
              <Pill className="text-accent-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Appointments */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Upcoming Appointments</h3>
          <Button size="sm" variant="outline">
            <Plus size={16} className="mr-2" />
            Schedule New
          </Button>
        </div>
        <div className="space-y-3">
          {upcomingAppointments.map((appointment) => (
            <div key={appointment.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-accent-100 rounded-full flex items-center justify-center mr-3">
                  <Video className="text-accent-600" size={20} />
                </div>
                <div>
                  <p className="font-medium">{appointment.type}</p>
                  <p className="text-sm text-gray-600">{appointment.provider}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium">{appointment.date}</p>
                <p className="text-sm text-gray-600">{appointment.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Messages */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Recent Messages</h3>
          <Button size="sm" variant="outline">View All</Button>
        </div>
        <div className="space-y-3">
          {recentMessages.map((message) => (
            <div key={message.id} className={`p-3 border rounded-lg ${message.unread ? 'bg-primary-50 border-primary-200' : 'border-gray-200'}`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center">
                    <p className="font-medium">{message.from}</p>
                    {message.unread && <div className="w-2 h-2 bg-primary-600 rounded-full ml-2"></div>}
                  </div>
                  <p className="text-sm font-medium text-gray-800 mt-1">{message.subject}</p>
                  <p className="text-sm text-gray-600 mt-1">{message.preview}</p>
                </div>
                <p className="text-xs text-gray-500">{message.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderAppointments = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Appointments</h2>
        <Button>
          <Plus size={16} className="mr-2" />
          Schedule New Appointment
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold mb-4">Upcoming Appointments</h3>
            <div className="space-y-4">
              {upcomingAppointments.map((appointment) => (
                <div key={appointment.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center mr-3">
                        <Video className="text-accent-600" size={24} />
                      </div>
                      <div>
                        <h4 className="font-semibold">{appointment.type}</h4>
                        <p className="text-gray-600">{appointment.provider}</p>
                      </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm ${
                      appointment.status === 'confirmed' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {appointment.status}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-gray-600">
                      <Calendar size={16} className="mr-2" />
                      <span>{appointment.date} at {appointment.time}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">Reschedule</Button>
                      <Button size="sm">Join Call</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button className="w-full justify-start">
                <Phone size={16} className="mr-2" />
                Emergency Contact
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <MessageCircle size={16} className="mr-2" />
                Message Provider
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Calendar size={16} className="mr-2" />
                View Calendar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMedications = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Medications</h2>
        <Button variant="outline">
          <Download size={16} className="mr-2" />
          Download Report
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold mb-4">Current Medications</h3>
        <div className="space-y-4">
          {medications.map((medication) => (
            <div key={medication.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                    <Pill className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold">{medication.name}</h4>
                    <p className="text-gray-600">{medication.dosage} - {medication.frequency}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Next refill</p>
                  <p className="font-medium">{medication.nextRefill}</p>
                </div>
              </div>
              <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-200">
                <div className="flex items-center">
                  <CheckCircle className="text-green-600 mr-2" size={16} />
                  <span className="text-sm text-green-600">Active</span>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">Request Refill</Button>
                  <Button size="sm" variant="outline">Set Reminder</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold mb-4">Medication Reminders</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-primary-50 rounded-lg">
            <div className="flex items-center">
              <Clock className="text-primary-600 mr-3" size={20} />
              <div>
                <p className="font-medium">Sertraline - 50mg</p>
                <p className="text-sm text-gray-600">Take with breakfast</p>
              </div>
            </div>
            <Button size="sm">Mark Taken</Button>
          </div>
          <div className="flex items-center justify-between p-3 bg-accent-50 rounded-lg">
            <div className="flex items-center">
              <Clock className="text-accent-600 mr-3" size={20} />
              <div>
                <p className="font-medium">Methylphenidate - 10mg</p>
                <p className="text-sm text-gray-600">Take before lunch</p>
              </div>
            </div>
            <Button size="sm">Mark Taken</Button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProgress = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Progress Tracking</h2>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold mb-4">Assessment Scores</h3>
        <div className="space-y-4">
          {assessmentScores.map((assessment, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium">{assessment.name}</h4>
                <div className="flex items-center">
                  <span className="text-2xl font-bold mr-2">{assessment.score}</span>
                  <div className={`px-2 py-1 rounded-full text-xs ${
                    assessment.trend === 'improving' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {assessment.trend}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>Last assessed: {assessment.date}</span>
                <Button size="sm" variant="outline">Retake Assessment</Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold mb-4">Mood Tracking</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span>Today</span>
              <div className="flex gap-1">
                {[1,2,3,4,5].map((i) => (
                  <button key={i} className={`w-8 h-8 rounded-full ${i <= 4 ? 'bg-green-500' : 'bg-gray-200'}`}>
                    {i <= 4 ? '😊' : '😐'}
                  </button>
                ))}
              </div>
            </div>
            <Button className="w-full">Log Mood</Button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold mb-4">Goals</h3>
          <div className="space-y-3">
            <div className="flex items-center">
              <CheckCircle className="text-green-600 mr-2" size={16} />
              <span className="text-sm">Take medication daily</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="text-green-600 mr-2" size={16} />
              <span className="text-sm">Exercise 3x per week</span>
            </div>
            <div className="flex items-center">
              <AlertCircle className="text-yellow-600 mr-2" size={16} />
              <span className="text-sm">Practice mindfulness</span>
            </div>
            <Button size="sm" variant="outline" className="w-full">
              <Plus size={16} className="mr-2" />
              Add Goal
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Settings</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold mb-4">Profile Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input type="text" value="Sarah Johnson" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" value="sarah.johnson@email.com" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input type="tel" value="(555) 123-4567" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
            </div>
            <Button>Update Profile</Button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold mb-4">Notification Preferences</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span>Appointment reminders</span>
              <input type="checkbox" defaultChecked className="toggle" />
            </div>
            <div className="flex items-center justify-between">
              <span>Medication reminders</span>
              <input type="checkbox" defaultChecked className="toggle" />
            </div>
            <div className="flex items-center justify-between">
              <span>Progress updates</span>
              <input type="checkbox" defaultChecked className="toggle" />
            </div>
            <div className="flex items-center justify-between">
              <span>Marketing emails</span>
              <input type="checkbox" className="toggle" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold mb-4">Privacy & Security</h3>
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              Change Password
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Two-Factor Authentication
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Download My Data
            </Button>
            <Button variant="outline" className="w-full justify-start text-red-600 border-red-300 hover:bg-red-50">
              Delete Account
            </Button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold mb-4">Support</h3>
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              <MessageCircle size={16} className="mr-2" />
              Contact Support
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <FileText size={16} className="mr-2" />
              Help Center
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Phone size={16} className="mr-2" />
              Emergency Contacts
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Logo height={40} />
              <div className="ml-4">
                <h1 className="text-xl font-semibold text-gray-800">Patient Dashboard</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <Bell size={20} />
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-accent-100 rounded-full flex items-center justify-center">
                  <User size={16} className="text-accent-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">Sarah J.</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <nav className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
              <div className="space-y-2">
                {[
                  { id: 'overview', label: 'Overview', icon: Activity },
                  { id: 'appointments', label: 'Appointments', icon: Calendar },
                  { id: 'medications', label: 'Medications', icon: Pill },
                  { id: 'progress', label: 'Progress', icon: Brain },
                  { id: 'settings', label: 'Settings', icon: Settings }
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center px-3 py-2 text-left rounded-lg transition-colors ${
                        activeTab === item.id
                          ? 'bg-accent-100 text-accent-700'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <Icon size={20} className="mr-3" />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'appointments' && renderAppointments()}
            {activeTab === 'medications' && renderMedications()}
            {activeTab === 'progress' && renderProgress()}
            {activeTab === 'settings' && renderSettings()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;