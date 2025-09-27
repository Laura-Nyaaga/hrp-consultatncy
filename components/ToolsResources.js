// Tools & Resources section with form moved to right column as requested
import Container from './Container'
import SectionHeader from './SectionHeader'
import ContactForm from './ContactForm'
import { Download, BookOpen, Video, FileText } from 'lucide-react'

const resources = [
  {
    icon: Download,
    title: "Strategic Planning Toolkit",
    description: "Comprehensive guide with templates and worksheets for effective strategic planning.",
    type: "PDF Download"
  },
  {
    icon: BookOpen,
    title: "Nonprofit Best Practices Guide",
    description: "Essential best practices for nonprofit governance, fundraising, and operations.",
    type: "Resource Guide"
  },
  {
    icon: Video,
    title: "Leadership Development Webinars",
    description: "On-demand webinar series covering key leadership skills and strategies.",
    type: "Video Series"
  },
  {
    icon: FileText,
    title: "Organizational Assessment Tool",
    description: "Self-assessment questionnaire to evaluate your organization's strengths and opportunities.",
    type: "Interactive Tool"
  }
]

export default function ToolsResources() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <Container>
        <SectionHeader
          title="Tools & Resources"
          subtitle="Free resources to help you strengthen your organization"
          className="text-center mb-16"
        />
        
        {/* Two-column layout with form on the right as requested */}
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Resources - Takes up 2/3 of the width */}
          <div className="lg:col-span-2">
            <div className="grid md:grid-cols-2 gap-8">
              {resources.map((resource, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <resource.icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <div className="text-sm text-primary-600 font-medium mb-2">{resource.type}</div>
                  <h3 className="text-lg font-semibold mb-3">{resource.title}</h3>
                  <p className="text-gray-600 mb-4">{resource.description}</p>
                  <button className="text-primary-600 font-semibold hover:text-primary-700 transition-colors">
                    Access Resource →
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          {/* Contact Form - Right column as requested */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-xl shadow-lg sticky top-8">
              <div className="mb-6">
                <h3 className="text-2xl font-semibold mb-3">Get in Touch</h3>
                <p className="text-gray-600">
                  Ready to discuss how we can help your organization? 
                  Contact us for a consultation.
                </p>
              </div>
              <ContactForm compact={true} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}