import { useState } from 'react';
import { Users, Briefcase, GraduationCap, UserCog, Star } from 'lucide-react';
import ElectricBorder from '../components/electriccard';

const teamData = {
  faculty: [
    { name: 'Dr. Rajesh Kumar', role: 'Dean, Student Affairs', image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
    { name: 'Dr. Priya Sharma', role: 'Faculty Advisor', image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
    { name: 'Dr. Amit Verma', role: 'Faculty Coordinator', image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
  ],
  osc: [
    { name: 'Arjun Singh', role: 'OSC Head', image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
    { name: 'Snehil Jhawar', role: 'OSC Member', image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
    { name: 'Vanshaj Kaushik', role: 'OSC Member', image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
    { name: 'Nandini Gupta', role: 'OSC Member', image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
  ],
  core: [
    { name: 'Rahul Mehta', role: 'Event Lead', image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
    { name: 'Ananya Patel', role: 'Creative Head', image: 'https://images.pexels.com/photos/1534527/pexels-photo-1534527.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
    { name: 'Karan Malhotra', role: 'Logistics Head', image: 'https://images.pexels.com/photos/1500667/pexels-photo-1500667.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
    { name: ' Ishita Rao', role: 'Media Lead', image: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
    { name: 'Vikram Saini', role: 'Technical Head', image: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
    { name: 'Meera Kapoor', role: 'Sponsorship Head', image: 'https://images.pexels.com/photos/1484726/pexels-photo-1484726.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
  ],
  members: [
    { name: 'Aryan Joshi', role: 'Event Coordinator', image: 'https://images.pexels.com/photos/1465316/pexels-photo-1465316.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
    { name: 'Diya Sharma', role: 'Social Media', image: 'https://images.pexels.com/photos/1493022/pexels-photo-1493022.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
    { name: 'Rohan Gupta', role: 'Volunteer Lead', image: 'https://images.pexels.com/photos/1462980/pexels-photo-1462980.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
    { name: 'Tanvi Reddy', role: 'Design Team', image: 'https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
    { name: 'Aditya Khanna', role: 'Stage Manager', image: 'https://images.pexels.com/photos/1462979/pexels-photo-1462979.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
    { name: 'Priyanka Nair', role: 'Hospitality', image: 'https://images.pexels.com/photos/1542087/pexels-photo-1542087.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
    { name: 'Yash Arora', role: 'Security Lead', image: 'https://images.pexels.com/photos/1462984/pexels-photo-1462984.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
    { name: 'Simran Kaur', role: 'Registration Desk', image: 'https://images.pexels.com/photos/1494777/pexels-photo-1494777.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2' },
  ],
};

const tabs = [
  { id: 'faculty', label: 'Faculty', icon: GraduationCap },
  { id: 'osc', label: 'OSC', icon: Star },
  { id: 'core', label: 'Core', icon: UserCog },
  { id: 'members', label: 'Members', icon: Users },
];

export default function Team() {
  const [activeTab, setActiveTab] = useState('osc');

  // Helper function to render team cards with ElectricBorder
  const renderTeamCards = (members: typeof teamData.faculty) => {
    return members.map((member, index) => (
      <ElectricBorder
        key={index}
        color="#7df9ff"
        speed={0.2}
        chaos={0.03}
        borderRadius={12}
        className="h-full"
      >
        <div className="card group hover:border-accent/40 transition-all duration-300 h-full">
          <div className="aspect-square overflow-hidden relative">
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <div className="p-4 text-center">
            <h3 className="font-semibold text-white group-hover:text-accent transition-colors">
              {member.name}
            </h3>
            <p className="text-sm text-gray-400 mt-1">{member.role}</p>
          </div>
        </div>
      </ElectricBorder>
    ));
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-16 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />
        <div className="max-w-6xl mx-auto relative">
          <h1 className="section-title">
            Meet Our <span>Team</span>
          </h1>
          <p className="text-gray-400 text-center max-w-2xl mx-auto -mt-6">
            The passionate individuals who make Frosh an unforgettable experience.
          </p>
        </div>
      </section>

      {/* Group Photo Section with ElectricBorder */}
      <section className="py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <ElectricBorder
            color="#5227FF"
            speed={0.2}
            chaos={0.1}
            borderRadius={16}
          >
            <div className="relative rounded-2xl overflow-hidden bg-dark-200 border border-dark-300">
              <img
                src="https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg?auto=compress&cs=tinysrgb&w=1400"
                alt="Frosh Team Group Photo"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-2xl font-bold text-white mb-2">The Frosh Family</h3>
                <p className="text-gray-300 max-w-2xl">
                  A dedicated team of 50+ members working tirelessly to welcome you to Thapar.
                  From planning events at 2 AM to executing flawless performances, we do it all
                  with passion and a shared vision of creating the best orientation experience.
                </p>
              </div>
            </div>
          </ElectricBorder>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-accent text-dark shadow-lg shadow-accent/30'
                    : 'bg-dark-200 text-gray-300 hover:bg-dark-300 hover:text-white'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="transition-all duration-300">
            {tabs.map((tab) => (
              <div
                key={tab.id}
                className={`grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 ${
                  activeTab === tab.id ? 'block' : 'hidden'
                }`}
              >
                {renderTeamCards(teamData[tab.id as keyof typeof teamData])}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      <section className="py-16 px-4 bg-dark-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Want to Join the <span className="text-accent">Team</span>?
          </h2>
          <p className="text-gray-400 mb-8">
            We're always looking for passionate individuals to help make Frosh even better.
            Reach out to us if you're interested in being part of the journey.
          </p>
          <a href="/contact" className="btn-primary inline-flex items-center gap-2">
            <Briefcase className="w-5 h-5" />
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  );
}