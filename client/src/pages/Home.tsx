import React from "react";
import heroImg from "../images/myHome.jpg";

const Home: React.FC = () => {
  return (
    <main>
      <section
        className="relative overflow-hidden min-h-[70vh] flex items-end"
        style={{
          backgroundImage: `url(${heroImg})`,

          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/10" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 py-20 sm:py-28 my-auto w-full">
          <p className="text-white/70 tracking-[0.35em] uppercase text-[10px] sm:text-xs">
            Live The Excellence
          </p>

          <h1 className="font-display text-white mt-4 leading-[0.95] text-6xl sm:text-8xl">
            Timeless
            <span className="block text-white">Luxury.</span>
          </h1>

          <p className="text-white/85 max-w-xl mt-6 text-base sm:text-lg">
            Where architectural innovation meets refined elegance — homes
            crafted for comfort, serenity, and prestige.
          </p>

          <div className="mt-8 flex gap-3 sm:gap-4">
            <button className="px-5 sm:px-6 py-2.5 rounded-full bg-white text-black font-medium shadow-md hover:bg-pearl-mutedHover transition-colors">
              Explore
            </button>

            <button className="px-5 sm:px-6 py-2.5 rounded-full border border-white/60 text-white hover:bg-white/10 transition-colors">
              Book a Viewing
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold">
          Featured Residences
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-pearl-card border border-pearl-border rounded-xl shadow-pearl hover:shadow-lg transition overflow-hidden"
            >
              <div className="aspect-[4/3] bg-pearl-surface" />

              <div className="p-5">
                <h3 className="font-medium text-lg">The Aris Residence</h3>
                <p className="text-pearl-subtle text-sm mt-1">
                  Elegant modern architecture located in the heart of the city.
                </p>

                <div className="flex items-center justify-between mt-4">
                  <span className="text-pearl-primary font-semibold">
                    $2.8k
                  </span>
                  <button className="text-sm px-3 py-1 rounded-full border border-pearl-border bg-pearl-mutedBtn hover:bg-pearl-mutedHover">
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;
