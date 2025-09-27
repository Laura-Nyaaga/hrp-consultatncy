// Business Development section (formerly "Our Expertise")
import Container from './Container'
import { Globe, Building2, Briefcase } from 'lucide-react'

const expertise = [
  {
    icon: Globe,
    title: "Strategic & Growth Consulting",
    description: "Expanding impact through strategy, leadership, and sustainability."
  },
  {
    icon: Building2,
    title: "Operational & Administrative Support", 
    description: "Streamlining processes for efficiency, productivity, and compliance."
  },
  {
    icon: Briefcase,
    title: "Financial & Compliance Advisory",
    description: "Ensuring financial health, accountability, and regulatory adherence."
  }
]

export default function BusinessDevelopment() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <Container> 
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
          {expertise.map((item, index) => (
<div key={index} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl ring-1 ring-gray-100 transition-shadow duration-300 flex items-start space-x-6">              <div className="bg-indigo-900 w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0">
                <item.icon className="h-8 w-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container> 
    </section>
  )
}