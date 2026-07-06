import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/auth/login?error=SignInRequired");
  }

  const role = session.user.role;

  switch (role) {
    case "FARMER":
      redirect("/dashboard/farmer");
    case "COMPANY_BUYER":
      redirect("/dashboard/company");
    case "ADMIN":
      redirect("/dashboard/admin");
    default:
      redirect("/");
  }
}
