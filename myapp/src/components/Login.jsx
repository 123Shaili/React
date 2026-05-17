function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      
      <div className="bg-white shadow-lg rounded-2xl p-6 w-80">
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        <input 
          type="text" 
          placeholder="Enter Username"
          className="w-full border p-2 rounded mb-3"
        />

        <input 
          type="password" 
          placeholder="Enter Password"
          className="w-full border p-2 rounded mb-4"
        />

        <button className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
          Login
        </button>
      </div>

    </div>
  )
}

export default Login