"use client";

export default function Features() {
  return (
    <section className="py-32 lg:py-48 relative">
      <div className="container mx-auto px-16 max-w-[1200px]">
        {/* Section Header */}
        <div className="text-center mb-24 lg:mb-32">
          <h2 className="text-[32px] lg:text-[48px] font-bold mb-6 tracking-tight">
            Built for <span className="text-heat-100">Modern Web</span>
          </h2>
          <p className="text-[16px] lg:text-[18px] text-black-alpha-64 max-w-[600px] mx-auto">
            Everything you need to transform websites into structured, LLM-ready data
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Large Feature - Spans 2 columns */}
          <div className="lg:col-span-2 bg-white/80 backdrop-blur-xl rounded-[24px] p-12 lg:p-16 border border-black-alpha-5 hover:border-black-alpha-10 transition-all duration-500 hover:scale-[1.02] shadow-lg hover:shadow-2xl group">
            <div className="mb-8">
              <div className="w-16 h-16 bg-heat-100/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <svg className="w-8 h-8 text-heat-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-[24px] lg:text-[28px] font-bold mb-4">Lightning Fast</h3>
              <p className="text-black-alpha-64 text-[16px] leading-relaxed">
                Process thousands of pages per second with our optimized scraping engine. Built for scale, ready for production.
              </p>
            </div>
            <div className="flex gap-4 mt-8">
              <div className="flex-1 bg-black-alpha-4 rounded-xl p-4">
                <div className="text-[24px] font-bold text-heat-100">10M+</div>
                <div className="text-[14px] text-black-alpha-56">Pages Scraped</div>
              </div>
              <div className="flex-1 bg-black-alpha-4 rounded-xl p-4">
                <div className="text-[24px] font-bold text-heat-100">&lt;100ms</div>
                <div className="text-[14px] text-black-alpha-56">Avg Response</div>
              </div>
            </div>
          </div>

          {/* Small Feature 1 */}
          <div className="bg-white/80 backdrop-blur-xl rounded-[24px] p-12 border border-black-alpha-5 hover:border-black-alpha-10 transition-all duration-500 hover:scale-[1.02] shadow-lg hover:shadow-2xl group">
            <div className="w-14 h-14 bg-accent-black/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <svg className="w-7 h-7 text-accent-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-[20px] font-bold mb-3">AI-Ready</h3>
            <p className="text-black-alpha-64 text-[15px] leading-relaxed">
              Structured data optimized for LLMs and AI models
            </p>
          </div>

          {/* Small Feature 2 */}
          <div className="bg-white/80 backdrop-blur-xl rounded-[24px] p-12 border border-black-alpha-5 hover:border-black-alpha-10 transition-all duration-500 hover:scale-[1.02] shadow-lg hover:shadow-2xl group">
            <div className="w-14 h-14 bg-accent-black/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <svg className="w-7 h-7 text-accent-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-[20px] font-bold mb-3">Flexible API</h3>
            <p className="text-black-alpha-64 text-[15px] leading-relaxed">
              Simple REST API that fits your workflow perfectly
            </p>
          </div>

          {/* Small Feature 3 */}
          <div className="bg-white/80 backdrop-blur-xl rounded-[24px] p-12 border border-black-alpha-5 hover:border-black-alpha-10 transition-all duration-500 hover:scale-[1.02] shadow-lg hover:shadow-2xl group">
            <div className="w-14 h-14 bg-accent-black/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <svg className="w-7 h-7 text-accent-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
            </div>
            <h3 className="text-[20px] font-bold mb-3">Cloud Native</h3>
            <p className="text-black-alpha-64 text-[15px] leading-relaxed">
              Fully managed infrastructure that scales automatically
            </p>
          </div>

          {/* Large Feature 2 - Spans 2 columns */}
          <div className="lg:col-span-2 bg-accent-black text-white rounded-[24px] p-12 lg:p-16 hover:scale-[1.02] transition-all duration-500 shadow-lg hover:shadow-2xl group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-heat-100/10 rounded-full blur-3xl -mr-32 -mt-32" />
            <div className="relative z-10">
              <div className="mb-8">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </div>
                <h3 className="text-[24px] lg:text-[28px] font-bold mb-4">Complete Control</h3>
                <p className="text-white/80 text-[16px] leading-relaxed max-w-[500px]">
                  Fine-tune every aspect of your scraping with advanced selectors, custom headers, and JavaScript rendering support.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 text-[14px] font-medium group-hover:bg-white/20 transition-all">
                <span>Explore Features</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
