import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [stats, setStats] = useState({
    appointments: 5,
    pendingNotes: 2,
    complianceAlerts: 1,
    upcomingSessions: 8,
    patientMessages: 3,
    billingIssues: 0
  });
  const navigate = useNavigate();

  // Close sidebar on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setSidebarOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (event) => {
      const sidebar = document.getElementById("sidebar");
      const menuToggle = document.querySelector(".menu-toggle");

      if (
        window.innerWidth <= 1024 &&
        sidebar &&
        !sidebar.contains(event.target) &&
        menuToggle &&
        !menuToggle.contains(event.target)
      ) {
        setSidebarOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleAlert = (type) => {
    alert(`Opening ${type} management interface...`);
  };

  const handleLogout = () => {
    // In a real app, you would clear tokens/session here
    navigate("/");
  };

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Navigation items
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "🏠", active: true },
    { id: "clients", label: "Clients", icon: "👥" },
    { id: "schedule", label: "Schedule", icon: "📅" },
    { id: "notes", label: "Clinical Notes", icon: "📝" },
    { id: "assessments", label: "Assessments", icon: "📊" },
    { id: "billing", label: "Billing", icon: "💰" },
    { id: "reports", label: "Reports", icon: "📈" },
    { id: "settings", label: "Settings", icon: "⚙️" },
  ];

  // Stats cards data
  const statCards = [
    { id: 1, label: "Today's Appointments", value: stats.appointments, color: "from-blue-500 to-cyan-500", icon: "📅" },
    { id: 2, label: "Pending Notes", value: stats.pendingNotes, color: "from-red-500 to-pink-500", icon: "📝" },
    { id: 3, label: "Compliance Alerts", value: stats.complianceAlerts, color: "from-amber-500 to-orange-500", icon: "⚠️" },
    { id: 4, label: "Upcoming Sessions", value: stats.upcomingSessions, color: "from-emerald-500 to-green-500", icon: "👥" },
    { id: 5, label: "Patient Messages", value: stats.patientMessages, color: "from-purple-500 to-indigo-500", icon: "💬" },
    { id: 6, label: "Billing Issues", value: stats.billingIssues, color: "from-gray-500 to-gray-700", icon: "💰" },
  ];

  // Today's schedule data
  const todaysSchedule = [
    { time: "9:00 AM", client: "Sarah Johnson", type: "Initial Assessment", status: "confirmed", duration: "60 min" },
    { time: "10:30 AM", client: "Michael Chen", type: "Follow-up", status: "confirmed", duration: "45 min" },
    { time: "1:00 PM", client: "Emily Rodriguez", type: "Therapy Session", status: "confirmed", duration: "50 min" },
    { time: "2:30 PM", client: "David Thompson", type: "Therapy Session", status: "confirmed", duration: "50 min" },
    { time: "4:00 PM", client: "Lisa Anderson", type: "Discharge Planning", status: "tentative", duration: "30 min" },
  ];

  // Recent activity data
  const recentActivity = [
    { id: 1, action: "Progress Note Signed", patient: "John Doe", time: "10 minutes ago", icon: "✅" },
    { id: 2, action: "Assessment Completed", patient: "Jane Smith", time: "45 minutes ago", icon: "📊" },
    { id: 3, action: "Appointment Scheduled", patient: "Robert Brown", time: "2 hours ago", icon: "📅" },
    { id: 4, action: "Treatment Plan Updated", patient: "Maria Garcia", time: "5 hours ago", icon: "📋" },
  ];

  // Quick actions
  const quickActions = [
    { id: 1, label: "Add Client", icon: "👤", action: () => alert("Adding new client...") },
    { id: 2, label: "Schedule Appointment", icon: "📅", action: () => alert("Scheduling appointment...") },
    { id: 3, label: "Write Note", icon: "📝", action: () => alert("Writing clinical note...") },
    { id: 4, label: "View Reports", icon: "📈", action: () => alert("Opening reports...") },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 font-sans">
      {/* Mobile Menu Toggle */}
      <button
        className="lg:hidden fixed top-6 left-6 z-50 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
        </svg>
      </button>

      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside
          id="sidebar"
          className={`fixed lg:static lg:translate-x-0 inset-y-0 left-0 z-40 w-72 bg-gradient-to-b from-blue-900 to-indigo-900 text-white transition-all duration-300 ease-in-out transform shadow-2xl ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full">
            {/* App Logo & Name */}
            <div className="p-6 pb-4 border-b border-blue-800/50">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-xl">🧠</span>
                </div>
                <div>
                  <div className="text-xl font-bold">HealthOS</div>
                  <div className="text-blue-300 text-xs">Behavioral Health Platform</div>
                </div>
              </div>
              <div className="text-xs text-blue-400 mt-2">v2.4.1 • HIPAA Compliant</div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-6 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => item.active && setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-left transition-all duration-200 ${
                    item.active
                      ? "bg-gradient-to-r from-blue-800/50 to-indigo-800/30 text-white shadow-inner border-l-4 border-cyan-400"
                      : "text-blue-200 hover:text-white hover:bg-blue-800/30"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                  {item.active && (
                    <span className="ml-auto w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
                  )}
                </button>
              ))}
            </nav>

            {/* User Profile & Actions */}
            <div className="p-6 border-t border-blue-800/50">
              <div className="flex items-center gap-3 mb-4">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-lg font-bold">DS</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-blue-900"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold truncate">Dr. David Smith</div>
                  <div className="text-sm text-blue-300 truncate">Licensed Psychologist</div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-2 mb-4">
                <button className="px-3 py-2 bg-blue-800/50 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors">
                  Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="px-3 py-2 bg-gradient-to-r from-red-600/20 to-red-700/30 hover:from-red-600/30 hover:to-red-700/40 text-red-300 hover:text-white rounded-lg text-sm font-medium transition-all duration-200 border border-red-700/30"
                >
                  Sign Out
                </button>
              </div>
              
              <div className="text-xs text-blue-400 text-center pt-2 border-t border-blue-800/30">
                Last login: Today, 8:45 AM
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content - Fixed to remove gap */}
        <main className="flex-1 lg:ml-72 min-w-0">
          {/* Top Header */}
          <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200/50 px-6 lg:px-8 py-6 sticky top-0 z-30">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">
                  Welcome back, Dr. Smith 👨‍⚕️
                </h1>
                <div className="flex items-center gap-3 text-gray-600">
                  <span>{currentDate}</span>
                  <span className="hidden lg:inline">•</span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    System Status: <span className="font-medium text-green-600">All Systems Operational</span>
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Search patients, notes..."
                    className="pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                  />
                </div>
                
                <button className="relative p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                
                <button className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 flex items-center gap-2">
                  <span>➕</span> New Task
                </button>
              </div>
            </div>
          </header>

          {/* Content Area - Direct padding without extra container */}
          <div className="p-6 lg:p-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
              {statCards.map((card) => (
                <div
                  key={card.id}
                  className={`bg-gradient-to-br ${card.color} rounded-2xl p-5 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="text-3xl font-bold">{card.value}</div>
                    <div className="text-2xl">{card.icon}</div>
                  </div>
                  <div className="text-sm font-medium opacity-90">{card.label}</div>
                  <div className="text-xs opacity-75 mt-2">
                    {card.value > 0 ? `Requires attention` : `All clear`}
                  </div>
                </div>
              ))}
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* Left Column - Schedule & Quick Actions */}
              <div className="lg:col-span-2 space-y-6">
                {/* Today's Schedule */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Today's Schedule</h2>
                      <p className="text-gray-600 text-sm">5 appointments scheduled</p>
                    </div>
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1">
                      View Full Calendar <span>→</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {todaysSchedule.map((appointment, index) => (
                      <div
                        key={index}
                        className={`flex items-center gap-4 p-4 rounded-xl border-l-4 ${
                          appointment.status === 'confirmed' 
                            ? 'border-blue-500 bg-blue-50/50' 
                            : 'border-amber-500 bg-amber-50/50'
                        } hover:bg-gray-50 transition-colors group`}
                      >
                        <div className="flex-shrink-0">
                          <div className="font-bold text-gray-900">{appointment.time}</div>
                          <div className="text-xs text-gray-500 mt-1">{appointment.duration}</div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-gray-900 truncate">{appointment.client}</div>
                          <div className="text-sm text-gray-600">{appointment.type}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
                            appointment.status === 'confirmed'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}>
                            {appointment.status}
                          </span>
                          <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {quickActions.map((action) => (
                      <button
                        key={action.id}
                        onClick={action.action}
                        className="flex flex-col items-center justify-center p-4 bg-gray-50 hover:bg-blue-50 rounded-xl border-2 border-transparent hover:border-blue-300 transition-all duration-300 hover:-translate-y-1 group"
                      >
                        <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">{action.icon}</div>
                        <div className="text-sm font-medium text-gray-900 text-center">{action.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
                  <div className="space-y-4">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-lg">
                          {activity.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-gray-900 truncate">{activity.action}</div>
                          <div className="text-sm text-gray-600 truncate">{activity.patient}</div>
                        </div>
                        <div className="text-sm text-gray-500 whitespace-nowrap">{activity.time}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column - Alerts & Stats */}
              <div className="space-y-6">
                {/* Critical Alerts */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <span className="text-red-500">⚠️</span> Critical Alerts
                  </h2>
                  <div className="space-y-4">
                    <div className="p-4 bg-red-50 rounded-xl border-l-4 border-red-500">
                      <div className="font-semibold text-gray-900 mb-2">Compliance Review Overdue</div>
                      <div className="text-sm text-gray-600 mb-3">Annual compliance training must be completed by March 15</div>
                      <button onClick={() => handleAlert("compliance")} className="w-full py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors">
                        Review Now
                      </button>
                    </div>
                    
                    <div className="p-4 bg-amber-50 rounded-xl border-l-4 border-amber-500">
                      <div className="font-semibold text-gray-900 mb-2">2 Unsigned Progress Notes</div>
                      <div className="text-sm text-gray-600 mb-3">Notes must be signed within 24 hours of session</div>
                      <button onClick={() => handleAlert("notes")} className="w-full py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg transition-colors">
                        Sign Notes
                      </button>
                    </div>
                    
                    <div className="p-4 bg-blue-50 rounded-xl border-l-4 border-blue-500">
                      <div className="font-semibold text-gray-900 mb-2">Assessment Pending: GAD-7</div>
                      <div className="text-sm text-gray-600 mb-3">Sarah Johnson - Due before next session</div>
                      <button onClick={() => handleAlert("assessment")} className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors">
                        Complete Assessment
                      </button>
                    </div>
                  </div>
                </div>

                {/* Patient Insights */}
                <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white">
                  <h2 className="text-xl font-bold mb-4">Patient Insights</h2>
                  <div className="space-y-4">
                    <div className="p-3 bg-white/10 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <div className="font-medium">Weekly Progress</div>
                        <div className="text-green-300 font-bold">+12%</div>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2">
                        <div className="bg-green-400 h-2 rounded-full" style={{ width: '65%' }}></div>
                      </div>
                    </div>
                    
                    <div className="p-3 bg-white/10 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <div className="font-medium">Session Attendance</div>
                        <div className="font-bold">94%</div>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2">
                        <div className="bg-cyan-400 h-2 rounded-full" style={{ width: '94%' }}></div>
                      </div>
                    </div>
                    
                    <div className="p-3 bg-white/10 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <div className="font-medium">Treatment Completion</div>
                        <div className="font-bold">78%</div>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2">
                        <div className="bg-purple-400 h-2 rounded-full" style={{ width: '78%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Upcoming Tasks */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Upcoming Tasks</h2>
                  <div className="space-y-3">
                    {[
                      { task: "Review treatment plans", due: "Today", priority: "high" },
                      { task: "Update client files", due: "Tomorrow", priority: "medium" },
                      { task: "Staff meeting", due: "Mar 15", priority: "low" },
                      { task: "Quarterly reports", due: "Mar 20", priority: "medium" },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg">
                        <div className={`w-3 h-3 rounded-full ${
                          item.priority === 'high' ? 'bg-red-500' :
                          item.priority === 'medium' ? 'bg-amber-500' : 'bg-blue-500'
                        }`}></div>
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">{item.task}</div>
                          <div className="text-sm text-gray-500">Due: {item.due}</div>
                        </div>
                        <button className="text-gray-400 hover:text-blue-600">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Section - Client Overview */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Active Clients Overview</h2>
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  View All Clients →
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { name: "Sarah Johnson", progress: 65, sessions: 12, status: "active" },
                  { name: "Michael Chen", progress: 42, sessions: 8, status: "active" },
                  { name: "Emily Rodriguez", progress: 85, sessions: 16, status: "discharge" },
                  { name: "David Thompson", progress: 28, sessions: 5, status: "active" },
                ].map((client, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-blue-300 transition-colors">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {client.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{client.name}</div>
                        <div className="text-xs text-gray-500">{client.sessions} sessions</div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Treatment Progress</span>
                        <span className="font-semibold">{client.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            client.progress > 70 ? 'bg-green-500' :
                            client.progress > 40 ? 'bg-blue-500' : 'bg-amber-500'
                          }`}
                          style={{ width: `${client.progress}%` }}
                        ></div>
                      </div>
                      <div className={`text-xs font-medium px-2 py-1 rounded-full inline-block ${
                        client.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {client.status === 'active' ? 'In Treatment' : 'Ready for Discharge'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-8 px-6 lg:px-8 py-4 border-t border-gray-200/50 bg-white/50">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
              <div>
                © 2024 Behavioral Health OS. All rights reserved. <span className="text-green-600 font-medium">• HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-4">
                <span>Support: support@healthos.com</span>
                <span className="hidden md:inline">•</span>
                <span>Emergency: 1-800-HELP-NOW</span>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;