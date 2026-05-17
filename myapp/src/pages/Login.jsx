function Login() {
  return (
    <div className="h-screen flex items-center justify-center bg-yellow-200">

      <div className="bg-white p-8 rounded-xl shadow-lg w-80">

        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        <input
          type="text"
          placeholder="Username"
          className="w-full border p-2 mb-3 rounded"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-3 rounded"
        />

        <button className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700">
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;