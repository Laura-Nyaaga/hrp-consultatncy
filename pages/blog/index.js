// Blog listing page
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import Container from '../../components/Container'
import SectionHeader from '../../components/SectionHeader'

const blogPosts = [
  {
    title: "Building Sustainable Nonprofit Organizations",
    excerpt: "Key strategies for creating long-term sustainability in nonprofit operations and impact.",
    image: "/images/blog-1.jpg",
    date: "March 15, 2024",
    author: "HRP Team",
    slug: "building-sustainable-nonprofit-organizations"
  },
  {
    title: "Strategic Planning Best Practices",
    excerpt: "Essential elements for developing and implementing effective strategic plans.",
    image: "/images/blog-2.jpg", 
    date: "March 10, 2024",
    author: "HRP Team",
    slug: "strategic-planning-best-practices"
  },
  {
    title: "Leadership Development in Times of Change",
    excerpt: "How to build adaptive leadership capacity during organizational transitions.",
    image: "/images/blog-3.jpg",
    date: "March 5, 2024", 
    author: "HRP Team",
    slug: "leadership-development-times-change"
  }
]

export default function Blog() {
  return (
    <>
      <Head>
        <title>Blog - HRP Consultancy</title>
        <meta name="description" content="Insights and best practices for organizational development, strategic planning, and nonprofit management." />
      </Head>

      <main>
        {/* Page Header */}
        <div className="bg-primary-600 text-white py-20">
          <Container>
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog & Insights</h1>
              <p className="text-xl text-primary-100 max-w-3xl mx-auto">
                Expert insights on strategy, leadership, and organizational development.
              </p>
            </div>
          </Container>
        </div>

        {/* Blog Grid */}
        <section className="py-16 lg:py-24">
          <Container>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <article key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="relative h-48">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-gray-500 mb-2">
                      {post.date} • By {post.author}
                    </div>
                    <h2 className="text-xl font-semibold mb-3 hover:text-primary-600 transition-colors">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-gray-600 mb-4">{post.excerpt}</p>
                    <Link 
                      href={`/blog/${post.slug}`}
                      className="text-primary-600 font-semibold hover:text-primary-700 transition-colors"
                    >
                      Read More →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>
      </main>
    </>
  )
}