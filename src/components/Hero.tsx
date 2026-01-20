import { ArrowRight, Download } from 'lucide-react';

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 transition-colors duration-500">
      <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
            Hi, I'm Manojkumar 👋
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600">
              Data Analyst & Business Intelligence Expert
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 font-light">
            Transforming data into actionable insights | SQL • Python • Tableau • Power BI
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
          <a
            href="#projects"
            className="group px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            View Projects
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#contact"
            className="group px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-2 border-slate-300 dark:border-slate-600 hover:border-blue-600 dark:hover:border-blue-500 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <Download className="w-5 h-5" />
            Download Resume
          </a>
        </div>

        <div className="pt-12 flex justify-center gap-8 text-sm text-slate-500 dark:text-slate-400">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-slate-900 dark:text-white">5+</span>
            <span>Projects</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-slate-900 dark:text-white">3+</span>
            <span>Tools Mastered</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-slate-900 dark:text-white">1</span>
            <span>Certification</span>
          </div>
        </div>
      </div>
    </section>
  );
}
