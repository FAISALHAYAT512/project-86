export default function CoursesPage() {
  const courses = [
    { name: "Complete Web Development Bootcamp", duration: "12 weeks" },
    { name: "AI & Machine Learning Masterclass", duration: "10 weeks" },
    { name: "Digital Marketing Fundamentals", duration: "6 weeks" },
    { name: "Python Programming for Beginners", duration: "8 weeks" },
    { name: "React & Next.js Advanced", duration: "10 weeks" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-purple-600 mb-6">💻 Available Courses</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {courses.map((course, index) => (
          <div key={index} className="bg-white p-6 shadow-lg rounded-2xl hover:shadow-xl transition">
            <h2 className="text-xl font-semibold">{course.name}</h2>
            <p className="mt-2 text-gray-700">Duration: {course.duration}</p>
            <button className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
              Enroll Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
