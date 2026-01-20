import { ExternalLink, TrendingUp } from 'lucide-react';

const projects = [
  {
    title: 'Customer Data Analysis',
    problem: 'Complete customer analytics project analyzing demographics, revenue contribution, product category performance, and payment behavior using real-world shopping mall data.',
    tools: ['SQL', 'Power BI', 'Excel', 'Orange Data Mining'],
    insight: 'Comprehensive analytics workflow identifying key customer segments and revenue drivers for strategic business decision-making.',
    github: 'https://github.com/eragarajumanojkumar/customer_data_analysis',
  },
  {
    title: 'Customer Segmentation Analysis',
    problem: 'Advanced customer segmentation project identifying distinct customer groups based on behavioral and demographic characteristics for targeted marketing strategies.',
    tools: ['Python', 'Data Analysis', 'Segmentation Models'],
    insight: 'Developed actionable customer segments enabling personalized marketing campaigns and improved customer retention strategies.',
    github: 'https://github.com/eragarajumanojkumar/customer_segmentation',
  },
  {
    title: 'IMDb Dataset Analysis',
    problem: 'Comprehensive IMDb dataset analysis using data cleaning, SQL queries, and visualization to uncover patterns in movies, ratings, and genres.',
    tools: ['SQL', 'Python', 'Data Visualization', 'Data Cleaning'],
    insight: 'In-depth insights on movie performance, rating distributions, and genre trends from extensive IMDb database analysis.',
    github: 'https://github.com/eragarajumanojkumar/IMDB',
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-white dark:bg-slate-900 transition-colors duration-500">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Real-world business problems solved through data-driven analysis
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <a
                  href={project.github}
                  className="p-2 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  aria-label="View on GitHub"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                {project.title}
              </h3>

              <div className="space-y-3 flex-grow">
                <div>
                  <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Business Problem
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Tools Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-700">
                  <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Key Insight
                  </h4>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-medium leading-relaxed">
                    {project.insight}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
