// Blog section component for homepage
import Image from 'next/image'
import Link from 'next/link'
import Container from './Container'
import SectionHeader from './SectionHeader'
import Button from './Button'

const featuredPosts = [
  {
    title: "Building Sustainable Nonprofit Organizations",
    excerpt: "Key strategies for creating long-term sustainability in nonprofit operations and impact.",
    image: "/images/blog-1.jpg",
    date: "March 15, 2024",
    slug: "building-sustainable-nonprofit-organizations"
  },
  {
    title: "Strategic Planning Best Practices", 
    excerpt: "Essential elements for developing and implementing effective strategic plans.",
    image: "/images/blog-2.jpg",
    date: "March 10, 2024",
    slug: "strategic-planning-best-practices"
  },
  {
    title: "Leadership Development in Times of Change",
    excerpt: "How to build adaptive leadership capacity during organizational transitions.",
    image: "/images/blog-3.jpg",
    date: "March 5, 2024",
    slug: "leadership-development-times-change"
  }
]

export default function BlogSection() {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <SectionHeader
          title="Latest Insights"
          subtitle="Expert advice and best practices for organizational growth"
          className="text-center mb-16"
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredPosts.map((post, index) => (
            <article key={index} className="group">
              <div className="relative h-48 mb-6 overflow-hidden rounded-lg">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="text-sm text-gray-500 mb-3">{post.date}</div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-primary-600 transition-colors">
                <Link href={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </h3>
              <p className="text-gray-600 mb-4">{post.excerpt}</p>
              <Link 
                href={`/blog/${post.slug}`}
                className="text-primary-600 font-semibold hover:text-primary-700 transition-colors"
              >
                Read More →
              </Link>
            </article>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button href="/blog" variant="secondary">
            View All Posts
          </Button>
        </div>
      </Container>
    </section>
  )
}