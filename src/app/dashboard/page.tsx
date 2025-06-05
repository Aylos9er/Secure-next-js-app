import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white overflow-hidden shadow-sm rounded-lg">
            <div className="p-6">
              <h1 className="text-2xl font-semibold text-gray-900">
                Welcome, {session.user.name || "User"}!
              </h1>
              <p className="mt-2 text-gray-600">
                You are signed in as {session.user.email}
              </p>
            </div>

            <div className="border-t border-gray-200">
              <div className="p-6">
                <h2 className="text-lg font-medium text-gray-900">
                  Your Dashboard
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {/* Dashboard Content */}
                  <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
                    <h3 className="text-base font-medium text-gray-900">
                      Profile Information
                    </h3>
                    <dl className="mt-4 space-y-4">
                      <div>
                        <dt className="text-sm font-medium text-gray-500">Name</dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {session.user.name || "Not set"}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          Email
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {session.user.email}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
                    <h3 className="text-base font-medium text-gray-900">
                      Account Security
                    </h3>
                    <div className="mt-4">
                      <button
                        type="button"
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                      >
                        Change Password
                      </button>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
                    <h3 className="text-base font-medium text-gray-900">
                      Account Status
                    </h3>
                    <div className="mt-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                        Active
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
