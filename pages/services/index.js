// Services listing page
import Head from 'next/head'
import Image from 'next/image'
import Container from '../../components/Container'
import SectionHeader from '../../components/SectionHeader'
import ServiceCard from '../../components/ServiceCard'
import Button from '../../components/Button'

const services = [
  {
    title: "Strategic Consulting",
    description: "Comprehensive strategic planning and implementation support to help organizations achieve their mission and vision.",
    image: "/images/service-strategic-consulting.jpg",
    features: ["Strategic Planning", "Mission Alignment", "Performance Metrics", "Implementation Support"]
  },
  {
    title: "Organizational Development",
    description: "Building stronger, more effective organizations through leadership development and capacity building.",
    image: "/images/service-organizational-development.jpg",
    features: ["Leadership Development", "Team Building", "Change Management", "Governance Support"]
  },
  {
    title: "Capacity Building",
    description: "Strengthening organizational capabilities to enhance effectiveness and sustainability.",
    image: "/images/service-capacity-building.jpg",
    features: ["Skills Development", "Systems Optimization", "Resource Mobilization", "Impact Measurement"]
  }
]

export default function Services() {
  return (
    <>
      <Head>
        <title>Services - HRP Consultancy</title>
        <meta name="description" content="Explore our comprehensive consulting services designed to help organizations grow and maximize their impact." />
      </Head>

      <main>
        {/* Page Header */}
        <div className="bg-primary-600 text-white py-20">
          <Container>
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
              <p className="text-xl text-primary-100 max-w-3xl mx-auto">
                Comprehensive consulting solutions to help your organization thrive.
              </p>
            </div>
          </Container>
        </div>

        {/* Services Grid */}
        <section className="py-16 lg:py-24">
          <Container>
            <SectionHeader
              title="How We Can Help"
              subtitle="Our range of services is designed to meet organizations at every stage of their journey"
              className="text-center mb-16"
            />
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <ServiceCard key={index} {...service} />
              ))}
            </div>

            <div className="text-center mt-12">
              <Button href="/contact" variant="primary">
                Get Started Today
              </Button>
            </div>
          </Container>
        </section>
      </main>
    </>
  )
}