import { Award, Zap, Target, Users } from 'lucide-react'

const About = () => {
  const features = [
    {
      icon: Target,
      title: 'Precision',
      description: 'Every pixel matters. We craft designs with meticulous attention to detail.',
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Pushing boundaries with cutting-edge solutions that set new standards.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Award-winning quality that exceeds expectations and delivers results.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Your vision, our expertise. Together we create something extraordinary.',
    },
  ]

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-gray-50 to-emerald-50/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">
              About Us
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
              Thousands of Awesome Creatives,
              <span className="text-emerald-600"> Delivered</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Esfore has designed and printed literally thousands of awesome creatives
              for some of the most trusted names in the industry. With over 15 years of
              excellence, we've become the trusted partner for established brands like
              Ayushman, Birla, Rehbar, Apple Kids, Woodpecker Interiors, Jawed Habib
              Hair n Beauty, and Seedhi Baat.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our commitment to originality means every design is authentic and unique
              to your brand. We combine creative excellence with quality printing to
              deliver solutions that make your brand stand out. From concept to final
              print, we bring your vision to life with precision and care.
            </p>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Design team at work"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
            <div className="absolute -top-8 -right-8 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 group"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About