export default function WhyChooseSonny() {
  const reasons = [
    {
      icon: '👨‍👩‍👧‍👦',
      title: 'Family-Owned Local Business',
      description: 'Three generations of garage door expertise serving our Utah neighbors since 1985.',
    },
    {
      icon: '💰',
      title: 'Upfront Transparent Pricing',
      description: 'No surprises, no hidden fees. Get your price before we start any work.',
    },
    {
      icon: '⚡',
      title: 'Same-Day Service Guarantee',
      description: 'Call before noon and we\'ll be there the same day, or your service call is free.',
    },
    {
      icon: '🛡️',
      title: 'Extended Warranty Options',
      description: 'Industry-leading warranties on parts and labor for your peace of mind.',
    },
    {
      icon: '😊',
      title: '100% Satisfaction Promise',
      description: 'If you\'re not happy, we\'re not done. We guarantee your complete satisfaction.',
    },
  ]

  return (
    <section className="section-padding">
      <div className="container-width">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose <span className="text-sunny-yellow">Garages by Sonny</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We combine old-fashioned values with modern service to deliver 
            the best garage door experience in Utah
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {reason.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{reason.title}</h3>
              <p className="text-gray-600">{reason.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-sunny-yellow/20 to-sky-blue/20 rounded-2xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Meet Sonny</h3>
            <div className="flex justify-center mb-6">
              <div className="w-32 h-32 bg-sunny-yellow rounded-full flex items-center justify-center text-6xl">
                👨‍🔧
              </div>
            </div>
            <blockquote className="text-lg italic text-gray-700 mb-4">
              "My grandfather started this business with one simple principle: 
              treat every customer like family. That means honest prices, 
              quality work, and standing behind everything we do. 
              When you call us, you're not just getting a repair – 
              you're getting a neighbor who cares about doing right by you."
            </blockquote>
            <p className="font-semibold">- Sonny Martinez, Owner</p>
          </div>
        </div>
      </div>
    </section>
  )
}