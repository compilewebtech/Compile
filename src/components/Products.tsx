const products = [
  {
    name: 'LaunchKit Pro',
    tagline: 'SaaS Starter Template',
    description: 'A complete starter kit for launching your SaaS product. Includes authentication, billing, dashboards, and more.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
    features: ['User Authentication', 'Stripe Integration', 'Admin Dashboard', 'Email Templates'],
    price: '$299',
    gradient: 'from-purple-600 to-indigo-600',
  },
  {
    name: 'AnalyticsPulse',
    tagline: 'Real-time Analytics Dashboard',
    description: 'Beautiful analytics dashboard with real-time data visualization and custom reporting capabilities.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop',
    features: ['Real-time Updates', 'Custom Reports', '50+ Chart Types', 'Data Export'],
    price: '$199',
    gradient: 'from-cyan-600 to-blue-600',
  },
  {
    name: 'FormCraft',
    tagline: 'Advanced Form Builder',
    description: 'Create beautiful, responsive forms with our drag-and-drop builder. Perfect for surveys, leads, and more.',
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&h=500&fit=crop',
    features: ['Drag & Drop', 'Conditional Logic', 'Integrations', 'Analytics'],
    price: '$149',
    gradient: 'from-emerald-600 to-teal-600',
  },
];

export function Products() {
  return (
    <section id="products" className="py-24 bg-[#0d0d14] relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">What We Build</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4 mb-6">
            Our Products
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Premium digital products crafted with care. Ready to use, easy to customize.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="group relative rounded-2xl bg-[#12121a] border border-white/5 overflow-hidden hover:border-purple-500/30 transition-all duration-500"
            >
              {/* Product Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${product.gradient} opacity-60`} />
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-sm font-medium">
                    {product.price}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <span className="text-purple-400 text-sm font-medium">{product.tagline}</span>
                <h3 className="text-xl font-bold text-white mt-1 mb-3">{product.name}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{product.description}</p>

                <div className="grid grid-cols-2 gap-2 mb-6">
                  {product.features.map((feature, i) => (
                    <span key={i} className="flex items-center gap-1.5 text-gray-500 text-xs">
                      <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </span>
                  ))}
                </div>

                <button className={`w-full py-3 rounded-xl bg-gradient-to-r ${product.gradient} text-white font-medium hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300`}>
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-4">Need a custom solution?</p>
          <button className="px-8 py-3 border border-purple-500/50 text-purple-400 rounded-xl font-medium hover:bg-purple-500/10 transition-all duration-300">
            Contact Us for Custom Development
          </button>
        </div>
      </div>
    </section>
  );
}
