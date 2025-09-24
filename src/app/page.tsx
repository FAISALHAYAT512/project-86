export default function HomePage() {
  return (
    <div className="text-center space-y-8">
      <section>
        <h1 className="text-4xl font-bold text-purple-600">Learn Online with Faisal eLearning 🎓</h1>
        <p className="mt-3 text-lg text-gray-700">
          Access high-quality courses and improve your skills anytime, anywhere. Start learning today!
        </p>
      </section>

      <section className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-purple-500">Web Development</h3>
          <p className="mt-2 text-gray-600">Learn HTML, CSS, JavaScript, React, and more.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-purple-500">Artificial Intelligence</h3>
          <p className="mt-2 text-gray-600">Explore AI, Machine Learning, and Data Science.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-purple-500">Digital Marketing</h3>
          <p className="mt-2 text-gray-600">Master SEO, Social Media, and Content Marketing.</p>
        </div>
      </section>
    </div>
  );
}
