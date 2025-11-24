import React from 'react'

const About: React.FC = () => {
  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="font-display text-4xl">About</h1>
      <p className="mt-4 text-lux-subtle max-w-3xl">
        We craft refined living spaces where sophistication meets comfort. Our commitment
        to architectural excellence ensures every residence blends timeless design with
        modern functionality.
      </p>
      <div className="mt-8 grid sm:grid-cols-3 gap-6">
        {['Residences', 'Awards', 'Years'].map((k, i) => (
          <div key={i} className="bg-lux-card border border-white/10 rounded-xl p-6 shadow-lux">
            <div className="text-lux-gold text-3xl font-display">{[180, 37, 8][i]}+</div>
            <div className="text-lux-subtle mt-1">{k}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default About
