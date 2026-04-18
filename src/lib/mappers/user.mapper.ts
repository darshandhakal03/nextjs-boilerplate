import type { DbUser } from "@/lib/db/schema";

export type SafeUser = {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  role: "user" | "admin";
};

export function mapDbUserToSafeUser(user: DbUser): SafeUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    image: user.image,
    role: user.role,
  };
}
