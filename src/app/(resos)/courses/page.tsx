export default function CoursesPage() {
  const courses = [
    "AI / Machine Learning",
    "Cybersecurity",
    "Cloud Engineering",
    "DevOps",
    "Data Engineering",
    "Java Full Stack",
    "Python Full Stack",
    "QA Automation",
  ];

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-10">
      <h1 className="text-5xl font-bold text-green-400 mb-10">
        Courses Management
      </h1>

      <div className="grid grid-cols-2 gap-6">
        {courses.map((course, index) => (
          <div
            key={index}
            className="bg-black/30 border border-white/10 rounded-3xl p-8 hover:border-green-400 transition"
          >
            <h2 className="text-2xl font-bold mb-4">
              {course}
            </h2>

            <p className="text-zinc-400 mb-6">
              Internal training and workforce placement course.
            </p>

            <div className="flex justify-between">
              <span className="text-cyan-400">
                Active Batch
              </span>

              <span className="text-green-400">
                Open
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}