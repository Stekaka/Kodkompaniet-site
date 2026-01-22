export default function PortfolioSection() {
  return (
    <section id="portfolio" className="bg-black text-white py-28 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-16">Tidigare projekt</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "NorthGrid Labs",
              description: "Modern tech startup med AI-driven lösningar",
              image: "/NGL_SS.png",
              website: "https://www.northgridlabs.com",
              isLive: true,
              hoverImage: "/NGL_SS.png"
            },
            {
              title: "E-handelsplattform",
              description: "Modern e-handel med betalningslösningar och lagerhantering",
              image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop&crop=center"
            },
            {
              title: "Portfolio-webbplats",
              description: "Kreativ design med interaktiva element och animationer",
              image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&h=600&fit=crop&crop=center"
            }
          ].map((project, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-2xl shadow-lg border border-gray-800 hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              {/* Hover overlay med website preview */}
              {project.website && (
                <div className="absolute inset-0 bg-black/95 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 flex flex-col">
                  {/* Website preview image */}
                  <div className="flex-1 p-2">
                    <div className="w-full h-full bg-white rounded-lg overflow-hidden shadow-lg relative">
                      <img
                        src={project.hoverImage}
                        alt={`${project.title} website preview`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                      {/* Browser chrome overlay */}
                      <div className="absolute top-0 left-0 right-0 h-8 bg-gray-200 rounded-t-lg flex items-center px-3">
                        <div className="flex gap-1.5">
                          <div className="w-3 h-3 rounded-full bg-red-400"></div>
                          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                          <div className="w-3 h-3 rounded-full bg-green-400"></div>
                        </div>
                        <div className="flex-1 mx-3 h-5 bg-gray-300 rounded text-xs flex items-center px-2 text-gray-600">
                          {project.website}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Action buttons - nu som overlay i botten */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-xs text-green-400 font-medium">Live</span>
                      </div>
                      <a 
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-green-400 to-green-500 text-black text-xs rounded-lg hover:from-green-300 hover:to-green-400 transition-all duration-200 font-medium"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>Besök</span>
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              )}
              
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-cover filter group-hover:brightness-75 transition-all duration-300"
                loading="lazy"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-left">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="text-sm text-gray-400">{project.description}</p>
                {project.isLive && (
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-xs text-green-400 font-medium">Live webbplats</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}