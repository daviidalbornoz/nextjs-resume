export default function Home() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-10">

      {/* Header */}
      <header className="bg-gray-900 text-white px-6 py-8 rounded mb-6">
        <h1 className="text-4xl font-bold text-white text-red-500 mb-1">David Albornoz</h1>
        <p className="text-sm text-gray-200">
          Tampa, FL | 813-589-6494 | davidalbornozz03@gmail.com |{" "}
          <a href="http://www.linkedin.com/in/david-albornoz" className="text-blue-400 underline">LinkedIn Profile</a>{" "}
          |{" "}
          <a href="https://github.com/daviidalbornoz" className="text-blue-400 underline">GitHub Profile</a>
        </p>
      </header>

      <main className="bg-white text-gray-900 px-6 py-6">

        {/* Education */}
        <section className="border-t border-gray-200 pt-6 mt-6">
          <h2 className="text-xl font-bold uppercase tracking-wide text-gray-800 mb-3 border-l-4 border-blue-600 pl-3">Education</h2>
          <div className="flex justify-between">
            <div>
              <p className="font-semibold">University of South Florida</p>
              <p className="text-sm text-gray-600">Business Analytics and Information Systems, B.S. | GPA: 3.43/4.0</p>
            </div>
            <div className="text-right text-sm text-gray-600">
              <p>Tampa, FL</p>
              <p>Expected Spring 2026</p>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="border-t border-gray-200 pt-6 mt-6">
          <h2 className="text-xl font-bold uppercase tracking-wide text-gray-800 mb-3 border-l-4 border-blue-600 pl-3">Skills</h2>
          <p className="text-sm text-gray-700 mb-1"><span className="font-semibold">Microsoft:</span> Word (Proficient), PowerPoint (Proficient), Excel (Proficient)</p>
          <p className="text-sm text-gray-700 mb-1"><span className="font-semibold">Languages:</span> English (Native), Spanish (Fluent)</p>
          <p className="text-sm text-gray-700"><span className="font-semibold">Coding/Technical:</span> Arduino (Basic), Python (Basic), Google Colab (Basic), Tableau (Basic)</p>
        </section>

        {/* Experience */}
        <section className="border-t border-gray-200 pt-6 mt-6">
          <h2 className="text-xl font-bold uppercase tracking-wide text-gray-800 mb-3 border-l-4 border-blue-600 pl-3">Experience</h2>

          <div className="mb-4">
            <div className="flex justify-between">
              <p className="font-semibold">University of South Florida Recreation and Wellness</p>
              <p className="text-sm text-gray-600">Tampa, FL</p>
            </div>
            <div className="flex justify-between">
              <p className="text-sm italic text-gray-600">Lifeguard</p>
              <p className="text-sm text-gray-600">Summer 2024 - Current</p>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-700 mt-2 flex flex-col gap-1">
              <li>Ensured safety at two on-campus pools by actively monitoring swimmers and responding to emergencies, resulting in zero major incidents.</li>
              <li>Managed crowd control during peak hours and special events by coordinating with team members to enforce pool rules.</li>
            </ul>
          </div>

          <div className="mb-4">
            <div className="flex justify-between">
              <p className="font-semibold">Navy Federal Credit Union</p>
              <p className="text-sm text-gray-600">Remote</p>
            </div>
            <div className="flex justify-between">
              <p className="text-sm italic text-gray-600">IT Service Desk Intern</p>
              <p className="text-sm text-gray-600">Summer 2023</p>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-700 mt-2 flex flex-col gap-1">
              <li>Resolved IT needs of Navy Federal members including password issues, account unlocks, and hardware troubleshooting.</li>
              <li>Optimized call times from 8 calls/day (30 min avg) to 20 calls/day (10 min avg), maximizing IT issues resolved.</li>
              <li>Reduced online IT ticket response times by 10% through ServiceNow Portal follow-ups and chat assistance.</li>
            </ul>
          </div>

          <div className="mb-4">
            <div className="flex justify-between">
              <p className="font-semibold">Danny Del Rio Pool</p>
              <p className="text-sm text-gray-600">Tampa, FL</p>
            </div>
            <div className="flex justify-between">
              <p className="text-sm italic text-gray-600">Seasonal Lifeguard</p>
              <p className="text-sm text-gray-600">Summer 2020 - Summer 2022</p>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-700 mt-2 flex flex-col gap-1">
              <li>Enforced pool safety rules, resulting in a summer with zero major accidents.</li>
              <li>Co-coached swim lessons for young children, introducing three stroke techniques and enabling every child to swim a full lap.</li>
            </ul>
          </div>

          <div className="mb-4">
            <div className="flex justify-between">
              <p className="font-semibold">Coldstone Creamery</p>
              <p className="text-sm text-gray-600">Tampa, FL</p>
            </div>
            <div className="flex justify-between">
              <p className="text-sm italic text-gray-600">Shift Lead</p>
              <p className="text-sm text-gray-600">October 2021 - April 2022</p>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-700 mt-2 flex flex-col gap-1">
              <li>Assigned nightly tasks to crew members, minimizing payroll costs by an average of 30 minutes per night.</li>
              <li>Communicated new store policies through weekly scheduled meetings to ensure cleanliness and food safety standards.</li>
            </ul>
          </div>
        </section>

        {/* Leadership */}
        <section className="border-t border-gray-200 pt-6 mt-6">
          <h2 className="text-xl font-bold uppercase tracking-wide text-gray-800 mb-4 border-l-4 border-blue-600 pl-3">Leadership</h2>

          <div className="mb-4">
            <div className="flex justify-between">
              <p className="font-semibold">Latin Dance Club at USF</p>
              <p className="text-sm text-gray-600">Tampa, FL</p>
            </div>
            <div className="flex justify-between">
              <p className="text-sm italic text-gray-600">President</p>
              <p className="text-sm text-gray-600">Fall 2024 - Spring 2025</p>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-700 mt-2 flex flex-col gap-1">
              <li>Managed an eboard of 8 members through weekly meetings covering lesson plans, event coordination, budgeting, and administrative duties.</li>
              <li>Planned and hosted 6+ on-campus events attended by 150-200 people each.</li>
              <li>Managed the club's budget of nearly $5,000 in accordance with university financial guidelines.</li>
              <li>Grew Instagram page by 30% to 2,300+ followers, generating 90k-100k page visits per month.</li>
            </ul>
          </div>

          <div className="mb-4">
            <div className="flex justify-between">
              <p className="font-semibold">Society of Hispanic Professional Engineers</p>
              <p className="text-sm text-gray-600">Tampa, FL</p>
            </div>
            <div className="flex justify-between">
              <p className="text-sm italic text-gray-600">Resume Critique / Assistant Director</p>
              <p className="text-sm text-gray-600">Fall 2022 - Spring 2023</p>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-700 mt-2 flex flex-col gap-1">
              <li>Critiqued an average of 10 resumes per week for margins, CAR method implementation, and grammar.</li>
              <li>Led two professional development workshops on professional branding and elevator pitches with ~30 members each.</li>
            </ul>
          </div>
        </section>

        {/* Volunteering */}
        <section className="border-t border-gray-200 pt-6 mt-6">
          <h2 className="text-xl font-bold uppercase tracking-wide text-gray-800 mb-3 border-l-4 border-blue-600 pl-3">Volunteering</h2>
          <div className="flex justify-between">
            <div>
              <p className="font-semibold">Community Food Pantry</p>
              <p className="text-sm italic text-gray-600">Volunteer</p>
            </div>
            <div className="text-right text-sm text-gray-600">
              <p>Tampa, FL</p>
              <p>May 2018 - Current</p>
            </div>
          </div>
          <ul className="list-disc list-inside text-sm text-gray-700 mt-2 flex flex-col gap-1">
            <li>Sorted and stocked goods for distribution to underserved community members.</li>
            <li>Translated English to Spanish for individuals with a language barrier.</li>
          </ul>
        </section>

        {/* Projects */}
        <section className="border-t border-gray-200 pt-6 mt-6">
          <h2 className="text-xl font-bold uppercase tracking-wide text-gray-800 mb-4 border-l-4 border-blue-600 pl-3">Projects</h2>
          <div className="mb-4">
            <p className="font-semibold">Cinema Select — AI-Assisted Movie Recommendation Engine</p>
            <p className="text-sm italic text-gray-600 mb-1">HTML, CSS, JavaScript, Git, GitHub, REST APIs | Spring 2025</p>
            <ul className="list-disc list-inside text-sm text-gray-700 flex flex-col gap-1">
              <li>Built a movie recommendation web app with a weighted similarity algorithm using genre, actors, director, and rating.</li>
              <li>Integrated TMDB API for dynamic poster and overview enrichment with graceful fallback handling.</li>
              <li>Designed cinematic UI with animated card hover effects and a real-time analytics insights panel.</li>
            </ul>
          </div>
        </section>

        <footer className="border-t border-gray-200 pt-6 mt-6 text-center text-sm text-gray-600">
          <p>David Albornoz | Tampa, FL</p>
        </footer>

      </main>

    </div>
  );
}