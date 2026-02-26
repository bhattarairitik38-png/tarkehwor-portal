"use server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getLiveComplaints() {
  return await prisma.complaint.findMany({
    include: { user: true },
    orderBy: { createdAt: 'desc' }
  });
}

export async function updateComplaintStatus(id: string, status: string) {
  await prisma.complaint.update({
    where: { id },
    data: { status }
  });
  revalidatePath("/admin"); // Refreshes the UI for all admins
}