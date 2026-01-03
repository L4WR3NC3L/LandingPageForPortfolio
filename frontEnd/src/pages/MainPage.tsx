import Reveal from "@/components/Reveal";

const MainPage = () => {
  return (
    <main className="w-full min-h-screen bg-gradient-to-b from-blue-50 to-white text-slate-800">
      {/* ================= HERO SECTION ================= */}
      <section className="relative max-w-7xl mx-auto px-6 pt-24 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <Reveal>
              <span className="inline-block mb-4 px-4 py-1 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full">
                Launch faster. Scale smarter.
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold leading-tight tracking-tight">
                Build modern products{" "}
                <span className="text-blue-600">without limits</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 text-lg text-slate-600 max-w-xl">
                A next-generation platform designed for speed, reliability, and
                growth. Trusted by developers and teams worldwide.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-8 flex flex-wrap gap-4">
                <button className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold shadow-lg hover:bg-blue-700 transition">
                  Get Started
                </button>
                <button className="px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-100 transition">
                  View Docs
                </button>
              </div>
            </Reveal>
          </div>

          {/* Right visual */}
          <Reveal>
            <div className="relative">
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-200 rounded-full blur-3xl opacity-50" />
              <div className="relative rounded-2xl bg-white shadow-xl p-6">
                <div className="h-48 rounded-lg bg-gradient-to-tr from-blue-500 to-cyan-400" />
              </div>
            </div>
          </Reveal>
        </div>

        {/* ================= INFO BAR ================= */}
        <Reveal delay={400}>
          <div className="mt-16 bg-white rounded-2xl shadow-lg px-8 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              {/* Item 1 */}
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600">120K+</p>
                <p className="text-sm text-slate-500 mt-1">Active Users</p>
              </div>

              {/* Divider */}
              <div className="hidden md:block w-px h-12 bg-slate-200" />

              {/* Item 2 */}
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600">4.5/5</p>
                <p className="text-sm text-slate-500 mt-1">User Ratings</p>
              </div>

              {/* Divider */}
              <div className="hidden md:block w-px h-12 bg-slate-200" />

              {/* Item 3 */}
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600">99.9%</p>
                <p className="text-sm text-slate-500 mt-1">Uptime</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
      

      {/* ================= VIDEO SECTION ================= */}
      <Reveal>
        <section className="max-w-6xl mx-auto px-6 pb-24">
          <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-black">
            <div className="aspect-video w-full">
              <video
                className="w-full h-full"
                controls
                preload="metadata"
                poster="https://via.placeholder.com/1280x720.png?text=Product+Trailer"
              >
                <source src="/trailer.mp4" type="video/mp4" />
              </video>
            </div>
          </div>

          <p className="mt-6 text-center text-slate-600 max-w-2xl mx-auto">
            Watch how our platform helps teams build, deploy, and scale products
            faster than ever.
          </p>
        </section>
      </Reveal>

      {/* ================= EXTRA SECTION (RECOMMENDED) ================= */}
      {/* Why this is important:
          - Explains value after attention (hero)
          - Converts users after video */}
      <section className="bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <Reveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center">
            Why teams choose us
          </h2>
          </Reveal>
          <Reveal>
            <p className="mt-4 text-center text-slate-600 max-w-2xl mx-auto">
              Designed with modern workflows in mind, from solo developers to
              fast-growing companies.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {/* Card 1 */}
            <Reveal>
              <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold text-blue-600">
                  Developer First
                </h3>
                <p className="mt-3 text-slate-600">
                  Clean APIs, clear docs, and tools that integrate seamlessly with
                  your stack.
                </p>
              </div>
            </Reveal>
            
            {/* Card 2 */}
            <Reveal delay={100}>
              <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold text-blue-600">
                  Secure by Default
                </h3>
                <p className="mt-3 text-slate-600">
                  Enterprise-grade security with encryption, monitoring, and
                  built-in safeguards.
                </p>
              </div>
            </Reveal>
            
            {/* Card 3 */}
            <Reveal delay={200}>
              <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold text-blue-600">
                  Built to Scale
                </h3>
                <p className="mt-3 text-slate-600">
                  From MVP to millions of users, our infrastructure grows with
                  you.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
};

export default MainPage;
