import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

function DashboardPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold">SmartGov Dashboard</h1>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Welcome to SmartGov Platform</h2>
          <p className="text-gray-600 mb-4">This is the dashboard where citizens can access government services.</p>

          {user && <p className="text-sm text-gray-500">Logged in as: {user.email}</p>}

          {/* Placeholder for services grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-100 rounded-lg p-6 text-center">
                <div className="text-3xl mb-2">📋</div>
                <h3 className="font-semibold">Service {i}</h3>
                <p className="text-sm text-gray-600 mt-2">Coming soon...</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

export default DashboardPage
