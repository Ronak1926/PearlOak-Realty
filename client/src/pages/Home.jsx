import React from 'react'

const Home = () => {
  return (
    <main>
      <section
        className="relative overflow-hidden min-h-[70vh] flex items-end"
        style={{
         backgroundImage:
            "url('https://images.unsplash.com/photo-1591474200742-8e512e6f98f8?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-lux-bg" />
        <div className="max-w-6xl mx-auto px-4 py-20 sm:py-28 relative w-full z-10">
          <p className="text-lux-gold/90 tracking-[0.35em] uppercase text-[10px] sm:text-xs">Live The Excellence</p>
          <h1 className="font-display text-white leading-[0.95] mt-4 text-6xl sm:text-8xl">
            Timeless
            <span className="block text-lux-gold">Luxury.</span>
          </h1>
          <p className="max-w-xl text-lux-subtle mt-6 text-base sm:text-lg">Where architectural innovation meets refined elegance — homes crafted for comfort, serenity, and prestige.</p>
          <div className="mt-8 flex gap-3 sm:gap-4">
            <button className="px-5 sm:px-6 py-2.5 rounded-full bg-lux-gold text-black font-medium hover:bg-lux-goldMuted transition-colors">Explore</button>
            <button className="px-5 sm:px-6 py-2.5 rounded-full border border-white/30 text-white hover:border-lux-gold hover:text-lux-gold transition-colors">Book a Viewing</button>
          </div>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="font-display text-2xl sm:text-3xl">Featured Residences</h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3].map((i)=> (
            <div key={i} className="bg-lux-card border border-white/10 rounded-xl p-4 shadow-lux">
              <div className="aspect-[4/3] rounded-lg bg-gradient-to-br from-white/5 to-white/0 border border-white/10" />
              <div className="mt-4 flex items-center justify-between">
                <h3 className="font-medium">The Aris Residence</h3>
                <span className="text-lux-gold">$2.8k</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Home
