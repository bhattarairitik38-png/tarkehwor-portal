"use server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function submitReport(data: {
  userId: string;
  category: string;
  title: string;
  ward: string;
  desc: string;
}) {
  try {
    await prisma.complaint.create({
      data: {
        category: data.category,
        title: data.title,
        ward: data.ward,
        description: data.desc,
        userId: data.userId,
        status: "PENDING",
      },
    });
    revalidatePath("/admin"); // Updates the admin dashboard automatically
    return { success: true };
  } catch (error) {
    console.error("Database Error:", error);
    return { success: false, error: "Failed to submit report" };
  }
}