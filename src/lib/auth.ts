import { cookies } from "next/headers"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { SESSION_COOKIE, SESSION_VALUE } from "@/lib/session"

export { SESSION_COOKIE, SESSION_VALUE }

export async function verifyAdminCredentials(
  username: string,
  password: string
): Promise<boolean> {
  console.log("[auth] DB URL defined:", !!process.env.DATABASE_URL)
  console.log("[auth] Looking up username:", username)
  const admin = await prisma.adminUser.findUnique({ where: { username } })
  console.log("[auth] Admin found:", !!admin)
  if (!admin) return false
  const match = await bcrypt.compare(password, admin.passwordHash)
  console.log("[auth] Password match:", match)
  return match
}

export async function setAdminSession() {
  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE, SESSION_VALUE, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  })
}

export async function clearAdminSession() {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE)
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies()
  return cookieStore.get(SESSION_COOKIE)?.value === SESSION_VALUE
}
