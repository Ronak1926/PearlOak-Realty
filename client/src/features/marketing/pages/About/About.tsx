import React from "react";

const About = () => {
  return (
    <section className="max-w-5xl mx-auto px-4 py-12 text-pearl-text">
      <h1 className="font-display text-4xl">About</h1>
      <p className="mt-4 text-pearl-subtle max-w-3xl">
        We are building a complete next-generation real estate platform designed
        for modern buyers, sellers, renters, and builders. Our mission is to
        combine simple UI, verified data, and intelligent AI insights to help you
        make faster, smarter, and more confident property decisions.
      </p>

      <p className="mt-4 text-pearl-subtle max-w-3xl">
        Whether you are searching for your dream home, exploring investment
        opportunities, listing your property, or evaluating builder projects, our
        platform is crafted to provide transparency, convenience, and trust—powered
        by real-time data and advanced property intelligence.
      </p>

      <div className="mt-10 space-y-10">
        <section>
          <h2 className="font-display text-2xl">What&apos;s Coming</h2>
          <ul className="mt-4 list-disc pl-6 text-pearl-subtle space-y-2">
            <li>
              <span className="text-pearl-text font-medium">
                Builder Schemes for New Homes:
              </span>
              Verified builders can publish project details, launch offers, payment
              plans, and exclusive schemes—giving buyers clarity before visiting the
              site.
            </li>

            <li>
              <span className="text-pearl-text font-medium">
                Individual Sale Listings:
              </span>
              Any homeowner can create a premium listing with high-quality photos,
              documents, property details, and pricing insights supported by market
              data.
            </li>

            <li>
              <span className="text-pearl-text font-medium">
                Individual Rent Listings:
              </span>
              List your home for rent with tenant preferences, availability dates,
              and deposit terms. Renters get clear insights and verified details.
            </li>

            <li>
              <span className="text-pearl-text font-medium">AI Home Rating:</span>
              Our AI engine evaluates homes based on location quality, nearby
              essentials, build signals, property age, market demand, pricing, and
              future growth.
            </li>

            <li>
              <span className="text-pearl-text font-medium">
                Essentials Within 2.5 km:
              </span>
              Instantly see schools, hospitals, markets, ATMs, gyms, transit points,
              parks, and daily needs around every home—mapped and verified.
            </li>

            <li>
              <span className="text-pearl-text font-medium">
                AI Home Comparison:
              </span>
              Compare multiple homes side-by-side with AI-driven scores, commute
              time, live market trends, area analysis, and objective pros & cons.
            </li>

            <li>
              <span className="text-pearl-text font-medium">Smart Filters:</span>
              Discover properties faster using filters for location, BHK, price
              range, amenities, area, property type, condition, and more.
            </li>

            <li>
              <span className="text-pearl-text font-medium">
                Property Insights & Predictions:
              </span>
              Early-stage support for AI predicting future price growth, rent
              yields, and investment value.
            </li>

            <li>
              <span className="text-pearl-text font-medium">
                User Dashboard & Activity Tracking:
              </span>
              Track saved homes, bookings, comparisons, visits, and buying progress.
            </li>

            <li>
              <span className="text-pearl-text font-medium">Admin Panel:</span>
              A dedicated admin dashboard to review all listings, verify owners,
              manage builders, monitor platform activity, and maintain data
              accuracy.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl">How This Helps You</h2>
          <div className="grid sm:grid-cols-3 gap-6 mt-4">
            <div className="bg-pearl-card border border-pearl-border rounded-xl p-6 shadow-pearl">
              <div className="text-pearl-primary text-2xl font-display">Buyers</div>
              <p className="text-pearl-subtle mt-2">
                Transparent ratings, area analysis, commute time, AI comparisons,
                project schemes, and verified listings help you choose the right
                home with confidence.
              </p>
            </div>

            <div className="bg-pearl-card border border-pearl-border rounded-xl p-6 shadow-pearl">
              <div className="text-pearl-primary text-2xl font-display">Sellers</div>
              <p className="text-pearl-subtle mt-2">
                Create trusted listings with documents, accurate pricing guidance,
                and professional visibility—attracting serious buyers and maximizing
                value.
              </p>
            </div>

            <div className="bg-pearl-card border border-pearl-border rounded-xl p-6 shadow-pearl">
              <div className="text-pearl-primary text-2xl font-display">Builders</div>
              <p className="text-pearl-subtle mt-2">
                Showcase projects, highlight amenities, publish schemes, and reach
                home seekers looking for new builds with verified developer
                credibility.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl">Platform Oversight & Admin Tools</h2>
          <p className="mt-4 text-pearl-subtle max-w-3xl">
            Our admin panel ensures the platform remains secure, verified, and
            trustworthy. Admins can review listings, approve builder projects,
            verify documents, and maintain platform quality. Backend analytics
            track user activity, property trends, and scoring model improvements.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl">Our Vision</h2>
          <p className="mt-4 text-pearl-subtle max-w-3xl">
            Real estate decisions are big decisions—emotionally and financially.
            Our vision is to eliminate confusion and uncertainty by providing
            clarity, facts, verified information, and intelligent tools that guide
            every user, whether first-time or experienced.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl">Our Commitment</h2>
          <p className="mt-4 text-pearl-subtle max-w-3xl">
            We are committed to accuracy, transparency, fairness, and constant
            improvement. As features roll out, we’ll continue refining our AI
            models, improving verification, and enhancing the overall user
            experience—ensuring you always have the best information to make the
            best choice.
          </p>
        </section>
      </div>
    </section>
  );
};

export default About;
