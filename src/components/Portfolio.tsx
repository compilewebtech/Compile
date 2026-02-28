import { useState } from 'react';

const projects = [
  {
    title: 'E-Commerce Platform',
    client: 'TechMart Inc.',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?w=800&h=600&fit=crop',
    description: 'A full-featured e-commerce platform with inventory management, payment processing, and analytics dashboard.',
    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe'],
    gradient: 'from-purple-600 to-pink-600',
  },
  {
    title: 'Healthcare App',
    client: 'MediCare Solutions',
    category: 'Mobile App',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
    description: 'Patient management and telemedicine application for healthcare providers with secure video consultations.',
    technologies: ['React Native', 'Firebase', 'WebRTC', 'HIPAA'],
    gradient: 'from-cyan-600 to-blue-600',
  },
  {
    title: 'FinTech Dashboard',
    client: 'WealthTrack',
    category: 'UI/UX Design',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    description: 'Investment portfolio tracking dashboard with real-time market data and AI-powered insights.',
    technologies: ['React', 'D3.js', 'Python', 'AWS'],
    gradient: 'from-emerald-600 to-teal-600',
  },
  {
    title: 'Restaurant Chain App',
    client: 'FoodHub',
    category: 'Mobile App',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=600&fit=crop',
    description: 'Multi-location restaurant ordering app with loyalty program and kitchen management system.',
    technologies: ['Flutter', 'Node.js', 'MongoDB', 'Stripe'],
    gradient: 'from-orange-600 to-red-600',
  },
  {
    title: 'Real Estate Platform',
    client: 'PropVista',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop',
    description: 'Property listing and virtual tour platform with 3D walkthrough capabilities and CRM integration.',
    technologies: ['Next.js', 'Three.js', 'Prisma', 'Vercel'],
    gradient: 'from-indigo-600 to-purple-600',
  },
  {
    title: 'EdTech Learning Platform',
    client: 'LearnSphere',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=600&fit=crop',
    description: 'Interactive online learning platform with live classes, progress tracking, and gamification.',
    technologies: ['React', 'Django', 'PostgreSQL', 'WebSocket'],
    gradient: 'from-yellow-600 to-orange-600',
  },
];

const categories = ['All', 'Web Development', 'Mobile App', 'UI/UX Design'];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 bg-[#0a0a0f] relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">Our Work</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4 mb-6">
            Featured Projects
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg mb-8">
            Explore our portfolio of successful projects delivered for clients across industries.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/50 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500`} />
              </div>

              {/* Project Info */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <span className={`text-sm font-medium px-3 py-1 rounded-full w-fit mb-3 bg-gradient-to-r ${project.gradient} text-white`}>
                  {project.category}
                </span>
                <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-3">Client: {project.client}</p>
                
                <div className={`overflow-hidden transition-all duration-500 ${hoveredProject === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <p className="text-gray-400 text-sm mb-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="px-2 py-1 bg-white/10 rounded text-xs text-gray-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
}
