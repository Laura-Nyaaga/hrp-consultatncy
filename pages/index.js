// Homepage component with all main sections
import Head from 'next/head'
import Hero from '../components/Hero'
import BusinessDevelopment from '../components/BusinessDevelopment'
import OrganizationalSolutions from '../components/OrganizationalSolutions'
import ToolsResources from '../components/ToolsResources'
import PartnersMarquee from '../components/PartnersMarquee'
import BlogSection from '../components/BlogSection'

export default function Home() {
  return (
    <>
      <Head>
        <title>HRP Consultancy - Supporting Your Mission, Every Step of the Way</title>
        <meta name="description" content="Strategic & Growth Consulting - Expanding impact through strategy, leadership, and sustainability." />
        <meta name="keywords" content="consulting, strategy, nonprofit, organizational development, capacity building" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://hrp-consultancy.com/" />
        <meta property="og:title" content="HRP Consultancy - Supporting Your Mission, Every Step of the Way" />
        <meta property="og:description" content="Strategic & Growth Consulting - Expanding impact through strategy, leadership, and sustainability." />
        <meta property="og:image" content="/images/hero.jpg" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://hrp-consultancy.com/" />
        <meta property="twitter:title" content="HRP Consultancy - Supporting Your Mission, Every Step of the Way" />
        <meta property="twitter:description" content="Strategic & Growth Consulting - Expanding impact through strategy, leadership, and sustainability." />
        <meta property="twitter:image" content="/images/hero.jpg" />
      </Head>

      <main>
        <Hero />
        <BusinessDevelopment />
        <OrganizationalSolutions />
        <ToolsResources />
        <PartnersMarquee />
        <BlogSection />
      </main>
    </>
  )
}