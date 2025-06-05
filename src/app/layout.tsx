import "./globals.css"
import { Inter } from "next/font/google"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import Link from "next/link"
import { Providers } from "@/components/providers"
import { SignOutButton } from "@/components/SignOutButton"

const inter = Inter({ subsets: ["latin"] })

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)

  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen bg-gray-100">
            {/* Navigation */}
            <nav className="bg-white shadow-sm">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                  <div className="flex">
                    <div className="flex-shrink-0 flex items-center">
                      <Link 
                        href="/"
                        className="text-xl font-bold text-gray-900"
                      >
                        Secure App
                      </Link>
                    </div>
                  </div>
                  <div className="flex items-center">
                    {session ? (
                      <div className="flex items-center space-x-4">
                        <Link
                          href="/dashboard"
                          className="text-gray-700 hover:text-gray-900"
                        >
                          Dashboard
                        </Link>
                        <SignOutButton />
                      </div>
                    ) : (
                      <div className="flex items-center space-x-4">
                        <Link
                          href="/login"
                          className="text-gray-700 hover:text-gray-900"
                        >
                          Sign in
                        </Link>
                        <Link
                          href="/register"
                          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
                        >
                          Sign up
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </nav>

            {/* Main content */}
            <main>{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  )
}

export const metadata = {
  title: "Secure Next.js App",
  description: "A secure Next.js application with authentication and authorization",
}
