import { User } from 'lucide-react';

export function ProfilePhoto() {
  return (
    <section id="profile" className="py-24 px-6 bg-slate-50 dark:bg-slate-800 transition-colors duration-500">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            About Me
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Get to know your future data analytics partner
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 items-center max-w-6xl mx-auto">
          {/* Profile Photo Section */}
          <div className="md:col-span-1 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl blur-xl opacity-20"></div>
              <div className="relative w-64 bg-white dark:bg-slate-900 rounded-2xl border-4 border-blue-600 dark:border-blue-400 shadow-2xl overflow-hidden flex items-center justify-center">
                <img src="/Profile_Pic.png" alt="Profile" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-2 -right-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold text-sm shadow-lg">
                Data Analyst
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                Manojkumar Eragaraju
              </h3>
              <p className="text-xl text-blue-600 dark:text-blue-400 font-semibold mb-4">
                Certified Data Analyst & Business Intelligence Specialist
              </p>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                I transform raw data into compelling stories that drive business decisions. With a strong foundation in SQL, Python, and modern BI tools like Tableau and Power BI, I specialize in creating end-to-end analytics solutions that deliver measurable business impact.
              </p>
            </div>

            {/* Key Statistics */}
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">3+</div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">GitHub Projects</p>
              </div>
              <div className="p-4 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">1</div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Certification</p>
              </div>
              <div className="p-4 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">DataMites</div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Certified</p>
              </div>
            </div>

            {/* Quick Links */}
            <div className="pt-4 space-y-3">
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide">Quick Links</p>
              <div className="flex flex-wrap gap-3">
                <a 
                  href="https://github.com/eragarajumanojkumar" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg hover:bg-blue-600 hover:text-white transition-colors text-sm font-medium"
                >
                  GitHub
                </a>
                <a 
                  href="https://www.linkedin.com/in/eragaraju-manojkumar-82b22b389/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg hover:bg-blue-600 hover:text-white transition-colors text-sm font-medium"
                >
                  LinkedIn
                </a>
                <a 
                  href="mailto:manojkumareragaraju@gmail.com"
                  className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg hover:bg-blue-600 hover:text-white transition-colors text-sm font-medium"
                >
                  Email
                </a>
                <a 
                  href="/Resume.pdf" 
                  download
                  className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg hover:bg-blue-600 hover:text-white transition-colors text-sm font-medium"
                >
                  Resume
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
