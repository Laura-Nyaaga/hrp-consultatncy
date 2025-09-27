// About page component
import Head from 'next/head'
import Container from '../components/Container'
import SectionHeader from '../components/SectionHeader'

export default function About() {
  return (
    <>
      <Head>
        <title>About - HRP Consultancy</title>
        <meta name="description" content="Learn about HRP Consultancy's mission, values, and approach to strategic consulting." />
      </Head>

      <main>
        {/* Page Header */}
        <div className="bg-primary-600 text-white py-20">
          <Container>
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">About HRP Consultancy</h1>
              <p className="text-xl text-primary-100 max-w-3xl mx-auto">
                Supporting organizations in achieving sustainable growth and meaningful impact.
              </p>
            </div>
          </Container>
        </div>

        {/* Content */}
        <section className="py-16 lg:py-24">
          <Container>
            <div className="max-w-4xl mx-auto">
              <SectionHeader
                title="Our Story"
                subtitle="Founded on the belief that every organization deserves strategic support to maximize their impact"
                className="text-center mb-12"
              />
              
              <div className="prose prose-lg mx-auto">
                <p>
                  HRP Consultancy was established with a clear mission: to provide comprehensive strategic and growth 
                  consulting services that help organizations expand their impact through effective strategy, leadership 
                  development, and sustainable practices.
                </p>
                
                <p>
                  Our team brings together decades of experience in organizational development, strategic planning, 
                  and capacity building. We work with nonprofits, social enterprises, and mission-driven organizations 
                  to help them navigate complex challenges and achieve their goals.
                </p>

                <h3>Our Values</h3>
                <ul>
                  <li><strong>Impact-Driven:</strong> We measure our success by the positive outcomes our clients achieve.</li>
                  <li><strong>Collaborative:</strong> We believe in working alongside our clients as true partners.</li>
                  <li><strong>Evidence-Based:</strong> Our strategies are grounded in research and best practices.</li>
                  <li><strong>Sustainable:</strong> We focus on building long-term organizational capacity.</li>
                </ul>
              </div>
            </div>
          </Container>
        </section>
      </main>
    </>
  )
}