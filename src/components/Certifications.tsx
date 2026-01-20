import { Award, ExternalLink } from 'lucide-react';

const certifications = [
  {
    title: 'Certified Data Analyst',
    issuer: 'DataMites',
    date: '2024',
    description: 'Comprehensive certification covering data analysis, visualization, statistical modeling, and business intelligence tools.',
    skills: ['Data Analysis', 'SQL', 'Python', 'Tableau', 'Power BI', 'Statistics'],
    link: '#',
  },
  {
    title: 'Internship Completion Certificate',
    issuer: 'Industry Partner',
    date: '2024',
    description: 'Real-time hands-on experience in data analytics, dashboard development, and insight delivery for business stakeholders.',
    skills: ['Dashboard Development', 'Business Intelligence', 'Reporting', 'Data Visualization'],
    link: '#',
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6 bg-white dark:bg-slate-900 transition-colors duration-500">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Certifications & Credentials
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Formal validation of skills and practical expertise
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="group p-8 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Award className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <a
                  href={cert.link}
                  className="p-2 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  aria-label="View certificate"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                {cert.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 font-medium mb-1">
                {cert.issuer}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-500 mb-4">
                {cert.date}
              </p>

              <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                {cert.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {cert.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs font-medium bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
