// Contact page component
import Head from 'next/head'
import Container from '../components/Container'
import ContactForm from '../components/ContactForm'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact - HRP Consultancy</title>
        <meta name="description" content="Get in touch with HRP Consultancy to discuss how we can support your organization's growth and impact." />
      </Head>

      <main>
        {/* Page Header */}
        <div className="bg-primary-600 text-white py-20">
          <Container>
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
              <p className="text-xl text-primary-100 max-w-3xl mx-auto">
                Ready to take your organization to the next level? Let's start the conversation.
              </p>
            </div>
          </Container>
        </div>

        {/* Contact Content */}
        <section className="py-16 lg:py-24">
          <Container>
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div>
                <h2 className="text-3xl font-bold mb-8">Let's Connect</h2>
                <p className="text-lg text-gray-600 mb-8">
                  We're here to help your organization achieve its mission. Reach out to discuss 
                  your needs and learn how our consulting services can support your goals.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary-100 p-3 rounded-lg">
                      <Mail className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <p className="text-gray-600">info@hrpconsultancy.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-primary-100 p-3 rounded-lg">
                      <Phone className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <p className="text-gray-600">+1 (555) 123-4567</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-primary-100 p-3 rounded-lg">
                      <MapPin className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Office</h3>
                      <p className="text-gray-600">
                        123 Nonprofit Way<br />
                        Impact City, IC 12345
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <ContactForm />
              </div>
            </div>
          </Container>
        </section>
      </main>
    </>
  )
}