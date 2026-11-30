import { requireUser } from "@/lib/auth/require";
import { uiCopy } from "@/lib/ui/copy";
import { createClient } from "@/lib/supabase/server";
import { PageHeading } from "@/components/PageHeading";
import { CreateGameForm } from "./CreateGameForm";

export default async function NewGamePage() {
  const user = await requireUser("/games/new");
  const supabase = await createClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("timezone")
    .eq("id", user.id)
    .single();

  return (
    <section className="narrow">
      <header className="page-header">
        <PageHeading {...uiCopy.postGame.heading} />
      </header>
      <CreateGameForm timezone={profile?.timezone ?? "Europe/London"} />
    </section>
  );
}
