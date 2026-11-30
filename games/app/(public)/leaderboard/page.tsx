import type { Metadata } from "next";
import { LeaderboardBoard } from "@/components/LeaderboardBoard";
import { PageHeading } from "@/components/PageHeading";
import { fetchLeaderboards } from "@/lib/gamification/leaderboard";
import { createClient } from "@/lib/supabase/server";
import { uiCopy } from "@/lib/ui/copy";

export const metadata: Metadata = {
  title: "Leaderboard · Direct Action Games",
  description: uiCopy.leaderboard.metaDescription,
};

export default async function LeaderboardPage() {
  const supabase = await createClient();
  const { joined, hosted } = await fetchLeaderboards(supabase);

  return (
    <section>
      <header className="page-header">
        <PageHeading {...uiCopy.leaderboard.heading} />
        <p className="page-lede">{uiCopy.leaderboard.subtitle}</p>
      </header>
      <LeaderboardGrid joined={joined} hosted={hosted} />
    </section>
  );
}

function LeaderboardGrid({
  joined,
  hosted,
}: {
  joined: Parameters<typeof LeaderboardBoard>[0]["board"];
  hosted: Parameters<typeof LeaderboardBoard>[0]["board"];
}) {
  return (
    <div className="sheet sheet--bleed leaderboard-grid">
      <section aria-labelledby="board-joined">
        <h2 id="board-joined" className="sheet-title">
          {uiCopy.leaderboard.joinedHeading}
        </h2>
        <LeaderboardBoard
          board={joined}
          metricLabel={uiCopy.leaderboard.sessionsJoined}
          metricKey="joined"
        />
      </section>
      <section aria-labelledby="board-hosted">
        <h2 id="board-hosted" className="sheet-title">
          {uiCopy.leaderboard.hostedHeading}
        </h2>
        <LeaderboardBoard
          board={hosted}
          metricLabel={uiCopy.leaderboard.sessionsPosted}
          metricKey="hosted"
        />
      </section>
    </div>
  );
}
