'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, ArrowRight, Tag, Search, TrendingUp, Clock, ChevronRight } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'
import { blogPosts, getAllCategories, searchPosts } from '@/data/blogPosts'
import '@/styles/blog.css'

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Posts')
  const [searchQuery, setSearchQuery] = useState('')
  const [displayCount, setDisplayCount] = useState(9)
  const [isLoading, setIsLoading] = useState(false)

  const categories = useMemo(() => {
    const allCategories = getAllCategories()
    return [
      { name: 'All Posts', count: blogPosts.length },
      ...allCategories
    ]
  }, [])

  const filteredPosts = useMemo(() => {
    let posts = blogPosts

    // Filter by category
    if (selectedCategory !== 'All Posts') {
      posts = posts.filter(post => post.category === selectedCategory)
    }

    // Filter by search query
    if (searchQuery) {
      posts = searchPosts(searchQuery)
    }

    return posts
  }, [selectedCategory, searchQuery])

  const displayedPosts = filteredPosts.slice(0, displayCount)
  const hasMore = displayCount < filteredPosts.length

  const loadMore = () => {
    setIsLoading(true)
    setTimeout(() => {
      setDisplayCount(prev => prev + 9)
      setIsLoading(false)
    }, 500)
  }

  // Get featured post (most recent)
  const featuredPost = blogPosts[0]

  return (
    <>
      <PageHeader
        backgroundImage="/images/landscape4.png"
        title="Garage Door Tips & Expert Advice"
        description="Learn from Utah's garage door professionals. Get maintenance tips, repair advice, and industry insights to keep your garage door running smoothly."
        className="text-center"
      />

      {/* Search and Filter Section */}
      <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            {/* Search Bar */}
            <div className="blog-search mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="blog-search-input"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => setSelectedCategory(category.name)}
                  className={`filter-button ${selectedCategory === category.name ? 'active' : ''}`}
                >
                  <span>{category.name} ({category.count})</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {!searchQuery && selectedCategory === 'All Posts' && (
        <section className="py-12">
          <div className="container">
            <div className="featured-post p-8 md:p-12 text-white">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-sm">
                      <TrendingUp size={14} className="mr-1.5" />
                      Featured Article
                    </span>
                    <span className="text-sm opacity-80">
                      {new Date(featuredPost.date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-thin mb-4">
                    {featuredPost.title}
                  </h2>
                  <p className="text-lg opacity-90 mb-6">
                    {featuredPost.excerpt}
                  </p>
                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="inline-flex items-center px-6 py-3 bg-white text-primary rounded-lg hover:bg-gray-100 transition-all group"
                  >
                    Read Full Article
                    <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                  </Link>
                </div>
                <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden">
                  <Image
                    src={featuredPost.featuredImage || '/images/blog/featured-default.jpg'}
                    alt={featuredPost.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="section-padding">
        <div className="container">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-2xl text-gray-500 mb-4">No articles found</p>
              <p className="text-gray-400">Try adjusting your search or filters</p>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayedPosts.map((post, index) => (
                  <article
                    key={post.id}
                    className="blog-card blog-scroll-reveal"
                    data-index={index}
                  >
                    <Link href={`/blog/${post.slug}`}>
                      <div className="blog-image-wrapper h-48 mb-6">
                        <Image
                          src={post.featuredImage || '/images/blog/default-thumbnail.jpg'}
                          alt={post.title}
                          fill
                          className="blog-image object-cover"
                        />
                      </div>
                    </Link>
                    
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="blog-category">
                          {post.category}
                        </span>
                        <span className="text-sm text-gray-500 flex items-center">
                          <Clock size={14} className="mr-1" />
                          {post.readTime}
                        </span>
                      </div>

                      <h3 className="blog-title mb-3">
                        <Link href={`/blog/${post.slug}`}>
                          {post.title}
                        </Link>
                      </h3>

                      <p className="text-gray-600 mb-6 line-clamp-3">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">
                          {new Date(post.date).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="inline-flex items-center text-primary font-light hover:gap-2 transition-all group"
                        >
                          Read More
                          <ArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" size={16} />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {hasMore && (
                <div className="mt-16 text-center">
                  <button
                    onClick={loadMore}
                    disabled={isLoading}
                    className="pagination-button"
                  >
                    <span className="relative z-10">
                      {isLoading ? 'Loading...' : 'Load More Articles'}
                    </span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="newsletter-section">
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-thin text-white mb-6">
              Never Miss a Garage Door Tip
            </h2>
            <p className="text-xl text-white/90 mb-10 font-light">
              Join thousands of homeowners who receive monthly maintenance reminders, 
              seasonal care tips, and exclusive offers.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="newsletter-input flex-1"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-white text-primary font-semibold rounded-2xl hover:bg-gray-100 transition-all transform hover:scale-105"
              >
                Subscribe Now
              </button>
            </form>
            <p className="text-sm text-white/70 mt-6">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
