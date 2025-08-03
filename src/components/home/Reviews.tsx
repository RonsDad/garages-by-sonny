'use client'

import { useState, useEffect } from 'react'

const reviews = [
  {
    id: 1,
    name: 'Sarah Johnson',
    location: 'Salt Lake City',
    rating: 5,
    date: '2 days ago',
    text: 'Spring broke on Saturday morning. Sonny was here within 30 minutes! Fixed it quickly and the price was exactly what he quoted on the phone. So refreshing to find honest service.',
    service: 'Spring Replacement',
    verified: true,
  },
  {
    id: 2,
    name: 'Mike Peterson',
    location: 'Eagle Mountain',
    rating: 5,
    date: '1 week ago',
    text: 'Finally! A garage door company that services Eagle Mountain quickly. They installed a new smart opener and it works perfectly with my phone. Great job!',
    service: 'Opener Installation',
    verified: true,
  },
  {
    id: 3,
    name: 'Lisa Chen',
    location: 'Draper',
    rating: 5,
    date: '2 weeks ago',
    text: 'Had 3 other companies come out and they all tried to sell me a new door. Sonny fixed my existing door for a fraction of the cost. Runs like new!',
    service: 'Repair Service',
    verified: true,
  },
  {
    id: 4,
    name: 'Robert Martinez',
    location: 'Sandy',
    rating: 5,
    date: '3 weeks ago',
    text: 'Emergency service at 10pm on a Sunday. Door wouldn\'t close and Sonny had it fixed within an hour. Can\'t recommend enough!',
    service: 'Emergency Repair',
    verified: true,
  },
]

export default function Reviews() {
  const [currentReview, setCurrentReview] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  return (
    <section className="section-padding bg-light-gray">
      <div className="container-width">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Real <span className="text-sunny-yellow">5-Star Reviews</span>
          </h2>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-2xl text-sunny-yellow">⭐</span>
              ))}
            </div>
            <span className="text-lg font-semibold">4.9/5.0</span>
            <span className="text-gray-600">(2,847 reviews)</span>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="card min-h-[300px]">
              <div className="absolute top-4 right-4">
                {reviews[currentReview].verified && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-fresh-green/10 text-fresh-green">
                    ✓ Verified Customer
                  </span>
                )}
              </div>

              <div className="animate-fade-in">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-sunny-yellow to-sky-blue rounded-full flex items-center justify-center text-2xl font-bold text-white">
                    {reviews[currentReview].name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{reviews[currentReview].name}</h3>
                    <p className="text-sm text-gray-600">
                      {reviews[currentReview].location} • {reviews[currentReview].date}
                    </p>
                  </div>
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(reviews[currentReview].rating)].map((_, i) => (
                    <span key={i} className="text-sunny-yellow">⭐</span>
                  ))}
                </div>

                <p className="text-gray-700 mb-4 text-lg leading-relaxed">
                  "{reviews[currentReview].text}"
                </p>

                <div className="inline-block bg-sky-blue/10 px-4 py-2 rounded-lg">
                  <span className="text-sm font-semibold text-sky-blue">
                    Service: {reviews[currentReview].service}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 mt-6">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentReview(index)
                    setIsAutoPlaying(false)
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentReview
                      ? 'w-8 bg-sunny-yellow'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">
              Join thousands of satisfied customers across Salt Lake Valley
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://g.page/r/garages-by-sonny/review"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Leave a Review
              </a>
              <a
                href="https://g.page/garages-by-sonny"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-blue hover:text-blue-600 font-semibold flex items-center justify-center gap-2"
              >
                See All Google Reviews →
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-sunny-yellow/10 rounded-lg p-4 max-w-2xl mx-auto">
          <p className="text-center text-sm text-gray-700">
            <span className="font-semibold">Owner Response:</span> Thank you for trusting us with your garage door needs! 
            We read every review and continuously improve our service. - Sonny
          </p>
        </div>
      </div>
    </section>
  )
}