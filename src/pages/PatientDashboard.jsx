import React, { useState } from "react";

const PatientDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [symptoms, setSymptoms] = useState({
    anxiety: 6,
    fatigue: 4,
    mood: 7,
    sleep: 5,
    energy: 3,
  });
  const [dailyNotes, setDailyNotes] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [medicationReminders, setMedicationReminders] = useState([
    { id: 1, name: "Sertraline", dosage: "50mg", time: "9:00 AM", taken: true },
    { id: 2, name: "Lorazepam", dosage: "0.5mg", time: "As Needed", taken: false },
  ]);

  // Get symptom label based on value
  const getSymptomLabel = (value) => {
    if (value <= 3) return { label: "Mild", color: "text-green-600 bg-green-50 border-green-200" };
    if (value <= 6) return { label: "Moderate", color: "text-yellow-600 bg-yellow-50 border-yellow-200" };
    return { label: "Severe", color: "text-red-600 bg-red-50 border-red-200" };
  };

  const getSymptomColor = (value) => {
    if (value <= 3) return "from-green-400 to-emerald-500";
    if (value <= 6) return "from-yellow-400 to-amber-500";
    return "from-red-400 to-rose-500";
  };

  // Handle symptom slider change
  const handleSymptomChange = (symptom, value) => {
    setSymptoms((prev) => ({
      ...prev,
      [symptom]: parseInt(value),
    }));
  };

  // Save symptoms
  const handleSaveSymptoms = () => {
    alert("Your symptoms have been saved. Thank you for tracking your progress!");
    // In a real app, you would send this data to an API
  };

  // Toggle medication reminder
  const toggleMedicationReminder = (id) => {
    setMedicationReminders(prev =>
      prev.map(med =>
        med.id === id ? { ...med, taken: !med.taken } : med
      )
    );
  };

  // Tabs
  const tabs = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "symptoms", label: "Symptoms", icon: "📈" },
    { id: "appointments", label: "Appointments", icon: "📅" },
    { id: "resources", label: "Resources", icon: "📚" },
  ];

  // Symptom data for detailed view
  const symptomData = [
    { name: "Anxiety", value: symptoms.anxiety, trend: "+2", color: "bg-purple-500" },
    { name: "Fatigue", value: symptoms.fatigue, trend: "-1", color: "bg-blue-500" },
    { name: "Mood", value: symptoms.mood, trend: "+1", color: "bg-yellow-500" },
    { name: "Sleep Quality", value: symptoms.sleep, trend: "-2", color: "bg-indigo-500" },
    { name: "Energy Level", value: symptoms.energy, trend: "0", color: "bg-green-500" },
  ];

  // Appointment data
  const appointments = [
    {
      id: 1,
      date: "Today, 2:00 PM",
      time: "2:00 PM - 3:00 PM",
      doctor: "Dr. Julie Wilson",
      type: "Therapy Session",
      status: "upcoming",
      videoLink: "https://meet.example.com/session-123",
    },
    {
      id: 2,
      date: "Tomorrow, 10:00 AM",
      time: "10:00 AM - 10:30 AM",
      doctor: "Dr. Michael Chen",
      type: "Medication Review",
      status: "upcoming",
    },
    {
      id: 3,
      date: "Friday, March 15",
      time: "3:00 PM - 4:00 PM",
      doctor: "Dr. Sarah Johnson",
      type: "Group Therapy",
      status: "scheduled",
    },
  ];

  // Quick actions
  const quickActions = [
    { 
      label: "Journal Entry", 
      icon: "📝", 
      action: () => alert("Opening journal..."),
      color: "from-blue-500 to-cyan-500"
    },
    { 
      label: "Video Session", 
      icon: "🎥", 
      action: () => window.open("https://meet.example.com", "_blank"),
      color: "from-purple-500 to-pink-500"
    },
    { 
      label: "Message Doctor", 
      icon: "💬", 
      action: () => alert("Opening messaging..."),
      color: "from-green-500 to-emerald-500"
    },
    { 
      label: "Crisis Support", 
      icon: "🆘", 
      action: () => alert("Connecting to crisis support..."),
      color: "from-red-500 to-rose-500"
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 md:p-6 font-sans">
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <span className="text-xl">👤</span>
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                  Welcome back, Alex 👋
                </h1>
                <p className="text-gray-600">Here's your health overview for today</p>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                💚 Good Progress
              </span>
              <span className="text-gray-400">•</span>
              <span className="text-sm text-gray-500">
                Last check-in: 2 hours ago
              </span>
            </div>
          </div>
          
          <div className="mt-4 lg:mt-0">
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 text-sm font-medium">
                📅 {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium flex items-center gap-2">
                <span>➕</span> New Entry
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-white p-1 rounded-xl border border-gray-200 mb-8 max-w-2xl">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
              }`}
            >
              <span className="text-base">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Left Column - Stats & Quick Actions */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl p-5 border border-blue-100 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg">😊</span>
                  <span className="text-xs font-semibold px-2 py-1 bg-green-100 text-green-800 rounded-full">
                    +12%
                  </span>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">7.2</div>
                <div className="text-sm text-gray-600">Average Mood Score</div>
              </div>

              <div className="bg-gradient-to-br from-white to-emerald-50 rounded-2xl p-5 border border-emerald-100 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg">💤</span>
                  <span className="text-xs font-semibold px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
                    6.5h
                  </span>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">82%</div>
                <div className="text-sm text-gray-600">Sleep Quality</div>
              </div>

              <div className="bg-gradient-to-br from-white to-purple-50 rounded-2xl p-5 border border-purple-100 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg">🎯</span>
                  <span className="text-xs font-semibold px-2 py-1 bg-purple-100 text-purple-800 rounded-full">
                    15 days
                  </span>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">24</div>
                <div className="text-sm text-gray-600">Consistency Streak</div>
              </div>
            </div>

            {/* Symptom Tracker */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Symptom Tracker</h2>
                  <p className="text-gray-600 text-sm">Track your symptoms daily</p>
                </div>
                <button className="text-blue-600 text-sm font-medium hover:text-blue-800">
                  View History →
                </button>
              </div>

              <div className="space-y-6">
                {Object.entries(symptoms).map(([key, value]) => {
                  const { label, color } = getSymptomLabel(value);
                  const gradient = getSymptomColor(value);
                  return (
                    <div key={key} className="space-y-3">
                      <div className="flex justify-between items-center">
                        <div className="font-medium text-gray-900 capitalize">
                          {key.replace(/([A-Z])/g, ' $1')}
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-50">
                            <span className={`text-xl font-bold ${value <= 3 ? 'text-green-600' : value <= 6 ? 'text-yellow-600' : 'text-red-600'}`}>
                              {value}
                            </span>
                          </div>
                          <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${color}`}>
                            {label}
                          </span>
                        </div>
                      </div>
                      <div className="relative">
                        <input
                          type="range"
                          min="0"
                          max="10"
                          value={value}
                          onChange={(e) => handleSymptomChange(key, e.target.value)}
                          className={`w-full h-3 bg-gradient-to-r from-green-200 via-yellow-200 to-red-200 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:border-4 hover:[&::-webkit-slider-thumb]:scale-110`}
                          style={{
                            '--thumb-border-color': value <= 3 ? '#10b981' : value <= 6 ? '#f59e0b' : '#ef4444'
                          }}
                        />
                        <div className="flex justify-between text-xs text-gray-500 mt-2">
                          <span>Mild</span>
                          <span>Moderate</span>
                          <span>Severe</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Journal Section */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <span>📝</span> Today's Journal
                </h3>
                <textarea
                  value={dailyNotes}
                  onChange={(e) => setDailyNotes(e.target.value)}
                  placeholder="How are you feeling today? What went well? Any challenges?"
                  className="w-full min-h-[120px] p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none resize-none text-gray-700 placeholder-gray-400 bg-gray-50"
                />
                <div className="flex justify-between items-center mt-4">
                  <div className="text-sm text-gray-500">
                    {dailyNotes.length}/500 characters
                  </div>
                  <button
                    onClick={handleSaveSymptoms}
                    className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300"
                  >
                    Save Entry
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.action}
                  className={`bg-gradient-to-br ${action.color} rounded-xl p-4 text-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
                >
                  <div className="text-2xl mb-2">{action.icon}</div>
                  <div className="text-sm font-medium">{action.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column - Appointments & Resources */}
          <div className="space-y-6">
            {/* Upcoming Appointments */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Upcoming Appointments</h2>
                <span className="text-blue-600 text-sm font-medium cursor-pointer hover:text-blue-800">
                  View All →
                </span>
              </div>

              <div className="space-y-4">
                {appointments.map((appointment) => (
                  <div
                    key={appointment.id}
                    className={`p-4 rounded-xl border-l-4 ${
                      appointment.status === 'upcoming'
                        ? 'border-blue-500 bg-gradient-to-r from-blue-50 to-cyan-50'
                        : 'border-gray-400 bg-gray-50'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="text-sm font-semibold text-gray-600 mb-1">
                          {appointment.date}
                        </div>
                        <div className="font-bold text-gray-900">{appointment.time}</div>
                      </div>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        appointment.status === 'upcoming'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {appointment.status === 'upcoming' ? 'Today' : 'Scheduled'}
                      </span>
                    </div>
                    <div className="text-gray-700 mb-3">{appointment.doctor}</div>
                    <div className="flex gap-2">
                      <button className="flex-1 py-2 px-3 border border-blue-500 text-blue-600 hover:bg-blue-50 text-sm font-medium rounded-lg transition-colors">
                        Reschedule
                      </button>
                      <button className="flex-1 py-2 px-3 bg-blue-500 text-white hover:bg-blue-600 text-sm font-medium rounded-lg transition-colors">
                        Join Call
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Medication Reminders */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Medication Reminders</h2>
                <span className="text-gray-400 text-sm">Today</span>
              </div>

              <div className="space-y-3">
                {medicationReminders.map((med) => (
                  <div
                    key={med.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => toggleMedicationReminder(med.id)}
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          med.taken
                            ? 'bg-green-100 text-green-600'
                            : 'bg-gray-200 text-gray-500'
                        }`}
                      >
                        {med.taken ? '✓' : '○'}
                      </button>
                      <div>
                        <div className="font-medium text-gray-900">{med.name}</div>
                        <div className="text-sm text-gray-500">{med.dosage}</div>
                      </div>
                    </div>
                    <div className="text-sm font-medium text-gray-700">
                      {med.time}
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-4 py-2.5 border-2 border-dashed border-gray-300 text-gray-600 rounded-lg hover:border-blue-500 hover:text-blue-600 transition-colors text-sm font-medium">
                + Add Medication
              </button>
            </div>

            {/* Wellness Resources */}
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 text-white">
              <h2 className="text-xl font-bold mb-3">Wellness Resources</h2>
              <p className="text-blue-100 mb-4 text-sm">
                Access tools and resources to support your mental health journey
              </p>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-between p-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors">
                  <span className="font-medium">Guided Meditation Library</span>
                  <span>→</span>
                </button>
                <button className="w-full flex items-center justify-between p-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors">
                  <span className="font-medium">Breathing Exercises</span>
                  <span>→</span>
                </button>
                <button className="w-full flex items-center justify-between p-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors">
                  <span className="font-medium">Sleep Sounds</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
            <span className="text-blue-600 text-sm font-medium cursor-pointer hover:text-blue-800">
              View All Activity →
            </span>
          </div>
          
          <div className="space-y-4">
            {[
              { action: "Journal Entry", time: "2 hours ago", emoji: "📝" },
              { action: "Symptom Check-in", time: "Yesterday, 3:00 PM", emoji: "📊" },
              { action: "Therapy Session", time: "Yesterday, 2:00 PM", emoji: "💬" },
              { action: "Medication Taken", time: "Yesterday, 9:00 AM", emoji: "💊" },
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg">
                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                  <span className="text-lg">{activity.emoji}</span>
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{activity.action}</div>
                  <div className="text-sm text-gray-500">{activity.time}</div>
                </div>
                <span className="text-gray-400">→</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;