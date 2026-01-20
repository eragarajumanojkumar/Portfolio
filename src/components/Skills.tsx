import { BarChart3, Database, Code2, LineChart, FileSpreadsheet, Brain } from 'lucide-react';

const skills = [
  {
    icon: BarChart3,
    title: 'Data Analysis & Statistics',
    description: 'Statistical modeling, hypothesis testing, and exploratory data analysis to extract meaningful insights.',
  },
  {
    icon: Database,
    title: 'SQL & Database Management',
    description: 'Complex query writing, data extraction, and database optimization for efficient data retrieval.',
  },
  {
    icon: Code2,
    title: 'Python (Pandas, NumPy)',
    description: 'Data manipulation, cleaning, and transformation using industry-standard Python libraries.',
  },
  {
    icon: LineChart,
    title: 'Tableau & Power BI Dashboards',
    description: 'Creating interactive, executive-ready dashboards that communicate key metrics effectively.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Business Intelligence & Reporting',
    description: 'End-to-end BI solutions from data modeling to automated reporting and KPI tracking.',
  },
  {
    icon: Brain,
    title: 'Machine Learning Fundamentals',
    description: 'Predictive modeling, classification, and regression techniques for advanced analytics.',
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-slate-50 dark:bg-slate-800 transition-colors duration-500">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Core Competencies
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A comprehensive toolkit for delivering end-to-end analytics solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="group p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg w-fit mb-4 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/40 transition-colors">
                  <Icon className="w-7 h-7 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                  {skill.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {skill.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
