import { listUsers } from "@/repository/user";

export async function getUserSummaries() {
  const users = await listUsers();

  return users.map((user) => ({
    id: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
  }));
}
