// Organizational Solutions section with tabs (full-width as requested)
import { useState } from 'react'
import Container from './Container'
import SectionHeader from './SectionHeader'
import { CheckCircle } from 'lucide-react'

const solutions = [
  {
    id: 'strategic-consulting',
    title: 'Strategic Consulting',
    description: 'Comprehensive strategic planning and implementation support.',
    features: [
      'Strategic planning facilitation',
      'Mission and vision development', 
      'SWOT analysis and planning',
      'Implementation roadmaps',
      'Performance measurement frameworks'
    ]
  },
  {
    id: 'organizational-development',
    title: 'Organizational Development',
    description: 'Building stronger, more effective organizations.',
    features: [
      'Leadership development programs',
      'Team effectiveness training',
      'Change management support',
      'Governance optimization',
      'Cultural transformation'
    ]
  },
  {
    id: 'capacity-building',
    title: 'Capacity Building',
    description: 'Strengthening organizational capabilities for sustainability.',
    features: [
      'Skills assessment and development',
      'Systems and process optimization',
      'Resource development strategies',
      'Technology integration',
      'Impact measurement systems'
    ]
  },
  {
    id: 'nonprofit-services',
    title: 'Nonprofit Services',
    description: 'Specialized support for nonprofit organizations.',
    features: [
      'Grant writing and fundraising',
      'Board development and training',
      'Volunteer management systems',
      'Program evaluation and assessment',
      'Strategic support', // Added as requested
      'Compliance and reporting'
    ]
  }
]

export default function OrganizationalSolutions() {
  const [activeTab, setActiveTab] = useState(solutions[0].id)
  const activeContent = solutions.find(solution => solution.id === activeTab)

  return (
    <section className="py-16 lg:py-24 bg-primary-600 text-white">
      {/* Blue background extended to include nonprofit services as requested */}
      <div className="bg-primary-600">
        <Container>
          <SectionHeader
            title="Our Organizational Solutions"
            subtitle="Comprehensive support designed to help your organization thrive"
            className="text-center mb-16 text-white"
            subtitleClassName="text-primary-100"
          />
        </Container>

        {/* Full-width tabs container as requested */}
        <div className="w-full bg-primary-700/50 border-y border-primary-500">
          <Container>
            {/* Tab Navigation - stretched to fit appropriately */}
            <div className="flex flex-wrap justify-center lg:justify-between gap-2 py-6">
              {solutions.map((solution) => (
                <button
                  key={solution.id}
                  onClick={() => setActiveTab(solution.id)}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 flex-1 lg:flex-initial min-w-0 ${
                    activeTab === solution.id
                      ? 'bg-white text-primary-600 shadow-lg'
                      : 'bg-transparent text-primary-100 hover:bg-primary-500 hover:text-white'
                  }`}
                >
                  {solution.title}
                </button>
              ))}
            </div>
          </Container>
        </div>

        {/* Tab Content */}
        <Container>
          <div className="py-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-6">{activeContent.title}</h3>
                <p className="text-xl text-primary-100 mb-8 leading-relaxed">
                  {activeContent.description}
                </p>
                
                <ul className="space-y-4">
                  {activeContent.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-6 w-6 text-primary-300 flex-shrink-0" />
                      <span className="text-primary-50">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl">
                <h4 className="text-2xl font-semibold mb-6">Ready to Get Started?</h4>
                <p className="text-primary-100 mb-6">
                  Let's discuss how our {activeContent.title.toLowerCase()} services can help 
                  your organization achieve its goals.
                </p>
                <a
                  href="/contact"
                  className="inline-block bg-white text-primary-600 font-semibold px-8 py-3 rounded-lg hover:bg-primary-50 transition-colors duration-200"
                >
                  Schedule a Consultation
                </a>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  )
}