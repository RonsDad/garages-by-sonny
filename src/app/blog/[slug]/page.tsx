import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Calendar, Clock, User, ArrowLeft, Share2, BookOpen, Tag } from 'lucide-react'
import { getPostBySlug, getRelatedPosts, getAllTags } from '@/data/blogPosts'
import PageHeader from '@/components/common/PageHeader'

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = getPostBySlug(params.slug)
  
  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: post.seo.metaTitle,
    description: post.seo.metaDescription,
    keywords: [post.seo.focusKeyword, ...post.tags].join(', '),
    openGraph: {
      title: post.seo.metaTitle,
      description: post.seo.metaDescription,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author.name],
      tags: post.tags,
      images: [
        {
          url: post.featuredImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seo.metaTitle,
      description: post.seo.metaDescription,
      images: [post.featuredImage],
    },
    alternates: {
      canonical: post.seo.canonicalUrl || `/blog/${post.slug}`,
    },
  }
}

// Generate static params for all blog posts
export async function generateStaticParams() {
  const { blogPosts } = await import('@/data/blogPosts')
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = getRelatedPosts(post)
  const allTags = getAllTags()

  // Add structured data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.excerpt,
    "author": {
      "@type": "Person",
      "name": post.author.name
    },
    "datePublished": post.date,
    "image": post.featuredImage,
    "publisher": {
      "@type": "Organization",
      "name": "Garages by Sonny",
      "logo": {
        "@type": "ImageObject",
        "url": "/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://garagesbysonny.com/blog/${post.slug}`
    }
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hero Section with Parallax Effect */}
      <div className="relative h-[60vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={post.featuredImage}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
        </div>
        
        <div className="relative h-full flex items-end">
          <div className="container pb-12">
            <Link
              href="/blog"
              className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors group"
            >
              <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" size={20} />
              Back to Blog
            </Link>
            
            <div className="max-w-4xl animate-fadeIn">
              <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm mb-4">
                <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/90 text-white">
                  {post.category}
                </span>
                <span className="flex items-center">
                  <Calendar size={16} className="mr-1" />
                  {new Date(post.date).toLocaleDateString('en-US', { 
                    month: 'long', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}
                </span>
                <span className="flex items-center">
                  <Clock size={16} className="mr-1" />
                  {post.readTime} read
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-thin text-white mb-6">
                {post.title}
              </h1>
              
              <p className="text-xl text-white/90 font-light">
                {post.excerpt}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <article className="section-padding">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Content Column */}
            <div className="lg:col-span-8">
              {/* Author Info */}
              <div className="flex items-center gap-4 mb-8 p-6 bg-gray-50 rounded-2xl">
                <div className="relative w-16 h-16 rounded-full overflow-hidden">
                  <Image
                    src={post.author.avatar || '/images/team/default-avatar.jpg'}
                    alt={post.author.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-lg">{post.author.name}</p>
                  <p className="text-gray-600">{post.author.role}</p>
                </div>
                <button 
                  className="ml-auto p-3 rounded-full hover:bg-white transition-colors group"
                  aria-label="Share this article"
                  title="Share this article"
                >
                  <Share2 className="text-gray-600 group-hover:text-primary transition-colors" size={20} />
                </button>
              </div>

              {/* Blog Content */}
              <div 
                className="blog-content prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: convertMarkdownToHtml(post.content) }}
              />

              {/* Tags */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Tag className="mr-2" size={20} />
                  Tagged In
                </h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/blog/tag/${tag.toLowerCase().replace(/\s+/g, '-')}`}
                      className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm transition-colors"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <div className="mt-16">
                  <h2 className="text-3xl font-light mb-8">You Might Also Like</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {relatedPosts.slice(0, 2).map((relatedPost) => (
                      <Link
                        key={relatedPost.id}
                        href={`/blog/${relatedPost.slug}`}
                        className="group"
                      >
                        <article className="related-post-card h-full">
                          <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                            {relatedPost.title}
                          </h3>
                          <p className="text-gray-600 mb-4 line-clamp-2">
                            {relatedPost.excerpt}
                          </p>
                          <div className="flex items-center text-sm text-gray-500">
                            <Clock size={14} className="mr-1" />
                            {relatedPost.readTime}
                          </div>
                        </article>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-8">
                {/* Newsletter CTA */}
                <div className="bg-gradient-to-br from-primary to-primary-dark text-white rounded-3xl p-8">
                  <h3 className="text-2xl font-light mb-4">Get Expert Tips Monthly</h3>
                  <p className="mb-6 text-white/90">
                    Join thousands of homeowners who receive our garage door maintenance tips.
                  </p>
                  <form className="space-y-4">
                    <input
                      type="email"
                      placeholder="Your email"
                      className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm text-white placeholder-white/70 border border-white/30 focus:border-white focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="w-full py-3 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      Subscribe
                    </button>
                  </form>
                </div>

                {/* Popular Tags */}
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold mb-4">Popular Topics</h3>
                  <div className="flex flex-wrap gap-2">
                    {allTags.slice(0, 10).map((tag) => (
                      <Link
                        key={tag}
                        href={`/blog/tag/${tag.toLowerCase().replace(/\s+/g, '-')}`}
                        className="px-3 py-1.5 bg-white hover:bg-gray-100 rounded-full text-sm transition-colors"
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-2xl p-8">
                  <BookOpen className="w-12 h-12 mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Need Immediate Help?</h3>
                  <p className="mb-6 text-gray-300">
                    Our garage door experts are available 24/7 for emergency repairs.
                  </p>
                  <a
                    href="tel:8017035047"
                    className="inline-flex items-center justify-center w-full py-3 bg-primary hover:bg-primary-light rounded-lg font-semibold transition-colors"
                  >
                    Call (801) 703-5047
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  )
}

// Simple markdown to HTML converter (you might want to use a library like marked or remark)
function convertMarkdownToHtml(markdown: string): string {
  return markdown
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    .replace(/^\* (.+)/gim, '<li>$1</li>')
    .replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')
    .replace(/\*\*(.*)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^/, '<p>')
    .replace(/$/, '</p>')
    .replace(/<\/p><h/g, '</p>\n<h')
    .replace(/<\/h(\d)><p>/g, '</h$1>\n<p>')
}