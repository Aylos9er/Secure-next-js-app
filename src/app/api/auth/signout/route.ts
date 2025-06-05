import { signOut } from "next-auth/react"
import { NextResponse } from "next/server"

export async function POST() {
  try {
    await signOut({ redirect: false })
    return NextResponse.redirect(new URL("/", process.env.NEXTAUTH_URL))
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to sign out" },
      { status: 500 }
    )
  }
}
