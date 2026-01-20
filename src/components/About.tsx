import { TrendingUp, Target, Lightbulb } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white dark:bg-slate-900 transition-colors duration-500">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-16 text-center">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
              Who I Am
            </h2>
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              I'm a Certified Data Analyst with a passion for uncovering insights hidden in complex datasets. My journey combines formal DataMites certification with practical, hands-on experience analyzing real-world business challenges.
            </p>
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mt-4">
              What sets me apart is my ability to bridge the gap between technical excellence and business impact. I don't just analyze data—I translate numbers into narratives that stakeholders understand and act upon. Whether it's SQL queries, Python scripts, or interactive dashboards, I approach every project with a results-first mindset.
            </p>
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mt-4">
              My specialization spans end-to-end analytics workflows: from data extraction and transformation to insight generation and compelling visualization. Through projects like customer segmentation, IMDb analysis, and comprehensive customer analytics, I've consistently delivered actionable intelligence that drives business growth.
            </p>
          </div>

          <div className="space-y-6">
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                    Data-Driven Mindset
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Leveraging statistical methods and analytical tools to uncover patterns that drive business growth.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Target className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                    Business-First Approach
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Every analysis starts with understanding the business problem and ends with actionable recommendations.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Lightbulb className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                    Clear Communication
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Translating technical findings into compelling narratives that resonate with stakeholders.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
