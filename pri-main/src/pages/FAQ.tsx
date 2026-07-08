import { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqs = [
  {
    question: 'What is Frosh and who can attend?',
    answer: 'Frosh is the official freshers\' orientation program at Thapar Institute of Engineering & Technology, designed to welcome new students to campus life. All first-year students (freshers) are welcome to attend, regardless of their branch or department. It\'s a 3-day event filled with campus tours, ice-breaking activities, cultural performances, and mentorship sessions.',
  },
  {
    question: 'Do I need to register in advance?',
    answer: 'Yes, advance registration is highly recommended to ensure we can accommodate all attendees and provide the best experience. Registration opens a few weeks before the event. Keep an eye on our website and social media for announcements. Walk-ins may be accommodated based on availability.',
  },
  {
    question: 'Is there a dress code for the events?',
    answer: 'Most daytime events have a casual dress code—wear comfortable clothes and shoes suitable for walking around campus. However, cultural nights and formal ceremonies may have a specific dress code which will be communicated beforehand. We recommend bringing at least one set of semi-formal attire for special occasions.',
  },
  {
    question: 'Will transportation be provided within campus?',
    answer: 'Yes, shuttle services will be available for day scholars to travel between key campus locations during the event. For outstation students, transportation from nearby railway stations and bus stands will be arranged on specific dates. Details will be shared via email after registration.',
  },
  {
    question: 'Can day scholars attend evening events?',
    answer: 'Absolutely! Day scholars are encouraged to attend all evening events including cultural nights, talent shows, and social gatherings. Special late-night transport arrangements will be made to ensure safe return. Extended gate pass timings will also be coordinated with the hostel authorities.',
  },
  {
    question: 'Is Frosh open to all first-year branches/departments?',
    answer: 'Yes! Frosh is inclusive of all first-year students across every branch and department at Thapar. Whether you\'re in Engineering, Sciences, or any other program, you\'re welcome to join. It\'s a great opportunity to meet students from different backgrounds and form lasting friendships.',
  },
  {
    question: 'What should I bring to the event?',
    answer: 'We recommend bringing: your college ID, a water bottle, comfortable walking shoes, a notepad for important information, your registered ticket/QR code, and a healthy dose of enthusiasm! For evening events, you may want to bring insect repellent and a light jacket. Avoid carrying valuables.',
  },
  {
    question: 'Who do I contact in case of an emergency during Frosh?',
    answer: 'Emergency contact numbers will be provided on your registration badge and are also available on our Contact page. Our volunteer team will be stationed throughout campus with communication devices. For medical emergencies, a first-aid station will be available 24/7 at the main venue.',
  },
  {
    question: 'Are meals provided during the event?',
    answer: 'Yes, meals and refreshments are provided for all registered participants. This includes breakfast, lunch, high tea, and dinner on event days. Please inform us of any dietary restrictions or food allergies during registration so we can accommodate your needs.',
  },
  {
    question: 'Can I bring my parents/guardians to the event?',
    answer: 'The orientation sessions on Day 1 are open for parents to attend. However, subsequent events are exclusively for students to foster peer bonding. A special parent orientation session is conducted separately to address their queries about the institution and student life.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-16 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />
        <div className="max-w-4xl mx-auto relative">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
              <HelpCircle className="w-8 h-8 text-accent" />
            </div>
          </div>
          <h1 className="section-title">
            Frequently Asked <span>Questions</span>
          </h1>
          <p className="text-gray-400 text-center max-w-2xl mx-auto -mt-6">
            Everything you need to know about Frosh. Can't find your answer? Reach out to us.
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-8 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`card overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'border-accent/30' : ''
                }`}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-medium text-white pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-accent flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="px-5 pb-5 pt-0">
                    <div className="h-px bg-dark-300 mb-4" />
                    <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 px-4 bg-dark-100">
        <div className="max-w-4xl mx-auto text-center">
          <MessageCircle className="w-12 h-12 text-accent mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Still Have Questions?
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Our team is here to help! Reach out to us and we'll get back to you as soon as possible.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary">
              Contact Us
            </Link>
            <a
              href="mailto:frosh@thapar.edu"
              className="btn-secondary border-dark-300 text-gray-300 hover:text-white hover:border-accent"
            >
              frosh@thapar.edu
            </a>
          </div>
        </div>
      </section>

      {/* Quick Tips */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-8">
            Quick <span className="text-accent">Tips</span> for Freshers
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { emoji: '🎯', tip: 'Register early to secure your spot' },
              { emoji: '👟', tip: 'Wear comfortable shoes for campus tours' },
              { emoji: '📱', tip: 'Save emergency contacts on your phone' },
              { emoji: '🤝', tip: "Don't hesitate to introduce yourself" },
            ].map((item, index) => (
              <div key={index} className="card p-4 text-center hover:border-accent/30 transition-colors">
                <span className="text-2xl block mb-2">{item.emoji}</span>
                <p className="text-gray-300 text-sm">{item.tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
