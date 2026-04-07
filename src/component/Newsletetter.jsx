const Newsletter = () => {
  return (
    <section
      id="newsletter"
      className="relative py-20 bg-[#0e7490] overflow-hidden"
    >
      {/* Decorative blurred circles */}
      <div className="absolute top-[-60px] left-[-60px] w-64 h-64 bg-[#0891b2]/40 rounded-full blur-3xl" />
      <div className="absolute bottom-[-60px] right-[-60px] w-64 h-64 bg-[#0891b2]/40 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        <h2
          className="text-3xl md:text-4xl font-bold text-white mb-4"
          style={{ fontFamily: "Merriweather, serif" }}
        >
          Dive Deeper
        </h2>
        <p className="text-cyan-100 mb-8">
          Get the latest ocean stories, conservation updates, and expedition
          reports delivered to your inbox.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-5 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-cyan-200 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm"
          />
          <button className="bg-white text-[#0891b2] hover:bg-cyan-50 font-semibold text-sm px-6 py-3 rounded-full transition-colors whitespace-nowrap">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
