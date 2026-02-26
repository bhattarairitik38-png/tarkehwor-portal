"use server";
import { prisma } from "@/lib/prisma";

export async function authenticate(data: any, mode: 'login' | 'register') {
  try {
    const { email, password, name } = data;

    if (mode === 'register') {
      const existing = await prisma.user.findUnique({ where: { email } });
      if (existing) throw new Error("User already exists");

      const user = await prisma.user.create({
        data: {
          email,
          password,
          name: name || "Citizen",
          role: email.endsWith('@tarkeshwor.gov.np') ? 'ADMIN' : 'CITIZEN',
        },
      });

      return {
        success: true,
        id: user.id,
        name: user.name,
        role: user.role,
        email: user.email
      };
    } 

    // LOGIN LOGIC
    const user = await prisma.user.findUnique({ where: { email } });
    
    // ⚠️ Security Tip: In production, use bcrypt to compare hashed passwords!
    if (!user || user.password !== password) throw new Error("Invalid credentials");

    // FIXED: Now returning the full object for Login too
    return { 
      success: true, 
      id: user.id,
      name: user.name,
      role: user.role,
      email: user.email
    };

  } catch (err: any) {
    return { success: false, error: err.message };
  }
}