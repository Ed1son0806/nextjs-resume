export default function Home() {
  return (
    <main className="max-w-4xl mx-auto px-8 py-12 bg-white text-gray-900 shadow-sm min-h-screen">
      
      {/* HEADER SECTION */}
      <header className="mb-8 border-b border-gray-400 pb-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-2 tracking-tight">
          Hsuan Hao Cheng {/* [cite: 1] */}
        </h1>
        <div className="text-sm text-gray-600 flex flex-wrap gap-2 items-center">
          <span>Tampa, FL</span> {/* [cite: 2] */}
          <span className="text-gray-300">|</span>
          <a href="mailto:aaedison0806@gmaill.com" className="hover:text-blue-600 transition-colors">
            aaedison0806@gmaill.com {/* [cite: 2] */}
          </a>
          <span className="text-gray-300">|</span>
          <span>656-216-7708</span> {/* [cite: 2] */}
          <span className="text-gray-300">|</span>
          <a href="#" className="hover:text-blue-600 transition-colors font-medium">
            LinkedIn {/* [cite: 2] */}
          </a>
        </div>
      </header>

      {/* EDUCATION SECTION */}
      <section className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 border-b border-gray-200 pb-1 mb-4 uppercase tracking-widest">
          Education {/* [cite: 3] */}
        </h2>
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              University of South Florida {/* [cite: 5] */}
            </h3>
            <p className="text-gray-700 italic">
              Bachelor of Science in Business Analysis and Information Systems {/* [cite: 4] */}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-gray-900 font-medium">May 2026</p> {/* [cite: 4] */}
            <p className="text-gray-500 text-sm">Tampa, FL</p> {/* [cite: 5] */}
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 border-b border-gray-200 pb-1 mb-4 uppercase tracking-widest">
          Skills {/* [cite: 6] */}
        </h2>
        <div className="text-gray-800 space-y-2 leading-relaxed">
          <p>
            <span className="font-semibold text-gray-900">Technical Skills:</span> Python, Java Script, Excel, Word, Powerpoint, Access, Tableau, Google Suite {/* [cite: 7, 8] */}
          </p>
          <p>
            <span className="font-semibold text-gray-900">Languages:</span> English (Fluent), Mandarine Chinese (Fluent), Japanese (Basic) {/* [cite: 9] */}
          </p>
        </div>
      </section>

      {/* INTERNSHIP EXPERIENCE SECTION */}
      <section className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 border-b border-gray-200 pb-1 mb-4 uppercase tracking-widest">
          Internship Experience {/* [cite: 10] */}
        </h2>
        <div className="mb-4">
          <div className="flex justify-between items-start mb-1">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Sales Intern</h3> {/* [cite: 11] */}
              <p className="text-gray-700 font-medium">GF-Tech</p> {/* [cite: 12] */}
            </div>
            <div className="text-right shrink-0">
              <p className="text-gray-900 font-medium">June 2024 – August 2024</p> {/* [cite: 11] */}
              <p className="text-gray-500 text-sm">Kaohsiung City, Taiwan</p> {/* [cite: 12] */}
            </div>
          </div>
          <ul className="list-disc list-outside ml-5 text-gray-700 space-y-2 mt-3 text-sm leading-relaxed">
            <li>
              Developed strong customer relationships by presenting tailored solutions that directly addressed client needs, leading to improved client engagement and higher retention rates. {/* [cite: 13] */}
            </li>
            <li>
              Assisted in conducting comprehensive market research and detailed analysis to identify potential business opportunities, assess industry trends, and expand the client base through targeted outreach efforts. {/* [cite: 14] */}
            </li>
            <li>
              Participated in client meetings and contributed to strategic discussions, offering insights on customer feedback and potential improvements to product offerings. {/* [cite: 15] */}
            </li>
            <li>
              Engaged in client relationship management, understanding client needs and offering tailored solutions aligned with GF-Tech’s eco-friendly initiatives. {/* [cite: 16] */}
            </li>
          </ul>
        </div>
      </section>

      {/* PROJECT EXPERIENCE SECTION */}
      <section className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 border-b border-gray-200 pb-1 mb-4 uppercase tracking-widest">
          Project Experience {/* [cite: 17] */}
        </h2>

        {/* Project 1 */}
        <div className="mb-6">
          <div className="flex justify-between items-start mb-1">
            <h3 className="text-lg font-semibold text-gray-900">
              MindTap Business Technology Training, Computer In Business Project {/* [cite: 18] */}
            </h3>
            <p className="text-gray-500 text-sm shrink-0 ml-4">Tampa, FL</p> {/* [cite: 19] */}
          </div>
          <p className="text-gray-700 font-medium mb-2">
            University of South Florida {/* [cite: 19] */}
          </p>
          <ul className="list-disc list-outside ml-5 text-gray-700 space-y-2 text-sm leading-relaxed">
            <li>
              Completed interactive training modules through MindTap, with a focus on business technology applications such as data analysis, digital tools, and productivity software. {/* [cite: 20] */}
            </li>
            <li>
              Trained in the use of Microsoft Word, Microsoft Excel, and Microsoft PowerPoint to enhance document creation, data management, and presentation skills for business contexts. {/* [cite: 21] */}
            </li>
          </ul>
        </div>

        {/* Project 2 */}
        <div className="mb-4">
          <div className="flex justify-between items-start mb-1">
            <h3 className="text-lg font-semibold text-gray-900">
              McGraw-Hill Connect Lab Training, Information Technology {/* [cite: 22] */}
            </h3>
            <p className="text-gray-500 text-sm shrink-0 ml-4">Tampa, FL</p> {/* [cite: 23] */}
          </div>
          <p className="text-gray-700 font-medium mb-2">
            University of South Florida {/* [cite: 23] */}
          </p>
          <ul className="list-disc list-outside ml-5 text-gray-700 space-y-2 text-sm leading-relaxed">
            <li>
              Developed proficiency in creating interactive dashboards and comprehensive reports using Tableau, which significantly enhanced the ability to analyze data effectively and support data-driven decision-making processes within various contexts. {/* [cite: 24] */}
            </li>
          </ul>
        </div>
      </section>

    </main>
  );
}