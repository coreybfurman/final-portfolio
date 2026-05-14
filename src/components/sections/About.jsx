export const About = () => {
  const frontendSkills = [
    "React",
    "Vue",
    "TypeScript",
    "TailwindCSS",
    "Svelte",
  ];

  const backendSkills = ["Node.js", "Python", "AWS", "MongoDB", "GraphQL"];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
          {" "}
          About Me
        </h2>

        <div className="rounded-xl p-8 border-white/10 border ">
          <p className="text-gray-300 mb-6">
            I am hardworking and excited to be gaining skills and experience.
            I’m friendly and interested in Coding and Graphic Design. I’m a full
            stack developer with two years of experience at West Mec academy,
            gaining college credits to fast track my education and learn more
            about coding!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl p6 hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4">Frontend</h3>
              <div className="flex flex-wrap gap-2">
                {frontendSkills.map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl p6 hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4">Backend</h3>
              <div className="flex flex-wrap gap-2">
                {backendSkills.map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all ">
            <h3 className="text-xl font-bold mb-4"> Education </h3>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>
                <strong>
                  High School Degree from Shadow Ridge High School (2022-2026)
                </strong>
              </li>
              <li>
                <strong>Relevant Coursework: xyz</strong>
              </li>
            </ul>
          </div>
          <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all ">
            <h3 className="text-xl font-bold mb-4"> Work Experience </h3>
            <div className="space-y-4 text-gray-300">
              <div>
                <h4 className="font-semibold">
                  {" "}
                  Crew Member at Mcdonalds (2023-2024){" "}
                </h4>
                <p>
                  Ran and made all food-oriented items such as fryer, Grill, and
                  assembly. Alongside this it was my duty to ensure cleanliness.
                </p>
              </div>

              <div>
                <h4 className="font-semibold">
                  {" "}
                  Volunteer Work at West Mec Academy (2025,2026){" "}
                </h4>
                <p>
                  Cleaned over 100 pounds of trash with a team to keep the trash
                  off a one mile stretch of road.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
