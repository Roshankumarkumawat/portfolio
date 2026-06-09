function Education() {
  const education = [
    {
      degree: "B.Tech (Computer Science Engineering)",
      college: "University of Engineering & Management (UEM), Jaipur",
      year: "2022 - 2026",
      cgpa: "8.0 CGPA",
    },
    {
      degree: "12th (RBSE)",
      college: "Asian children senior secondary school",
      year: "2021 - 2022",
      percentage: "85%",
    },
    {
      degree: "10th (RBSE)",
      college: "Asian children senior secondary school",
      year: "2019 - 2020",
      percentage: "82%",
    },
  ];

  return (
    <section id="education" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-10">
          Education
        </h2>

        <div className="space-y-6">
          {education.map((item, index) => (
            <div
              key={index}
              className="border border-zinc-700 rounded-xl p-6"
            >
              <h3 className="text-2xl font-semibold">
                {item.degree}
              </h3>

              <p className="text-zinc-400 mt-2">
                {item.college}
              </p>

              <p className="text-zinc-500">
                {item.year}
              </p>

              <p className="text-zinc-300 mt-2">
                {item.cgpa || item.percentage}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;