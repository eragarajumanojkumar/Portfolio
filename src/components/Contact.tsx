import { Mail, Linkedin, Github, FileText } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 transition-colors duration-500">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
          Let's Work Together
        </h2>
        <p className="text-xl text-slate-700 dark:text-slate-300 mb-4 leading-relaxed max-w-2xl mx-auto">
          I'm actively seeking opportunities as a Data Analyst, Business Analyst, or Business Intelligence Analyst where I can contribute to data-driven decision making and business growth.
        </p>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-12">
          Ready to transform your data into actionable insights.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <a
            href="mailto:manojkumareragaraju@gmail.com"
            className="group p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <Mail className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-900 dark:text-white">Email</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Get in touch</p>
          </a>

          <a
            href="https://www.linkedin.com/in/eragaraju-manojkumar-82b22b389/"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <Linkedin className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-900 dark:text-white">LinkedIn</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Connect with me</p>
          </a>

          <a
            href="https://github.com/eragarajumanojkumar"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <Github className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-900 dark:text-white">GitHub</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">View projects</p>
          </a>

          <a
            href="/Resume.pdf"
            download
            className="group p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <FileText className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-900 dark:text-white">Resume</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Download PDF</p>
          </a>
        </div>

        <div className="pt-8 border-t border-slate-300 dark:border-slate-700">
          <p className="text-slate-600 dark:text-slate-400">
            © 2024 Data Analyst Portfolio. Built with precision and attention to detail.
          </p>
        </div>
      </div>
    </section>
  );
}
