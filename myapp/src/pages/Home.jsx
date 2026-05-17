function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-blue-400 to-purple-500 text-white">
      
      <h1 className="text-5xl font-bold mb-6">Welcome to My Landing Page</h1>
      <p className="text-lg">This is a creative landing page built with Vite and Tailwind CSS.</p>

      <button className="mt-6 bg-white text-purple-600 px-6 py-2 rounded-lg hover:bg-gray-200">
        Get Started
      </button>

    </div>
  );
}

export default Home;