import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export async function AuthButtons() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <Link href="/login" className="nav-link">
        Sign in
      </Link>
    );
  }

  return (
    <form action="/auth/signout" method="post">
      <button type="submit" className="nav-link">
        Sign out
      </button>
    </form>
  );
}
