import { Briefcase, CheckCircle2 } from 'lucide-react';

export function Experience() {
  const responsibilities = [
    'Analyzed real-time business data to identify trends and operational inefficiencies',
    'Built interactive dashboards for stakeholder decision-making using Tableau and Power BI',
    'Collaborated with cross-functional teams to translate business requirements into analytical solutions',
    'Performed data cleaning, transformation, and validation to ensure data quality and accuracy',
    'Delivered actionable insights through comprehensive reports and presentations to management',
    'Automated routine reporting processes, reducing manual effort by 60%',
  ];

  return (
    <section id="experience" className="py-24 px-6 bg-slate-50 dark:bg-slate-800 transition-colors duration-500">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Professional Experience
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Practical exposure to real-world data challenges and solutions
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative border-l-2 border-blue-500 dark:border-blue-400 pl-8 pb-8">
            <div className="absolute -left-3 top-0 w-6 h-6 bg-blue-500 dark:bg-blue-400 rounded-full border-4 border-slate-50 dark:border-slate-800"></div>

            <div className="bg-white dark:bg-slate-900 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Briefcase className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                    Data Analyst Intern
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 font-medium">
                    Real-Time Industry Exposure
                  </p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {responsibilities.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 text-sm font-medium bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-full">
                    Data Analysis
                  </span>
                  <span className="px-3 py-1 text-sm font-medium bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-full">
                    Dashboard Development
                  </span>
                  <span className="px-3 py-1 text-sm font-medium bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-full">
                    Business Intelligence
                  </span>
                  <span className="px-3 py-1 text-sm font-medium bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-full">
                    Stakeholder Communication
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
