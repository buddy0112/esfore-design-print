import { Palette, Package, Globe, Smartphone } from 'lucide-react'

const Services = () => {
  const services = [
    {
      icon: Palette,
      title: 'Branding Services',
      description: 'Complete branding solutions including logo design, brand identity, and visual elements.',
      features: ['Logo Design', '3D Logos', 'Brand Identity', 'Visual Guidelines'],
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: Package,
      title: 'Business Essentials',
      description: 'Professional business cards, stationery, and essential print materials.',
      features: ['Business Cards', 'Letterheads', 'Envelopes', 'Brand Stationery'],
      color: 'from-teal-500 to-cyan-500',
    },
    {
      icon: Globe,
      title: 'Marketing Materials',
      description: 'Eye-catching flyers, brochures, and catalogs that promote your brand.',
      features: ['Flyers & Pamphlets', 'Brochures', 'Catalogs', 'Promotional Materials'],
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Smartphone,
      title: 'Specialized Printing',
      description: 'ID cards, menu cards, stickers, tags, lanyards, and custom print solutions.',
      features: ['ID Cards & Badges', 'Menu Cards', 'Stickers & Tags', 'Lanyards'],
      color: 'from-blue-500 to-emerald-500',
    },
  ]

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
            Design & Print Services
          </h2>
          <p className="text-lg text-gray-600">
            Complete design and printing solutions for your brand. From concept to
            final print, we deliver quality that exceeds expectations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl border border-gray-100 hover:border-emerald-200 transition-all hover:shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity blur-3xl rounded-full" />
              <div className="relative">
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}
                >
                  <service.icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <div className="space-y-3">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                <button className="mt-8 text-emerald-600 font-semibold hover:text-emerald-700 transition-colors flex items-center gap-2 group/btn">
                  Learn More
                  <span className="group-hover/btn:translate-x-1 transition-transform">
                    →
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services