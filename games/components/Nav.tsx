import Link from "next/link";
import { AuthButtons } from "@/components/AuthButtons";
import { DirectActionBrand } from "@/components/DirectActionBrand";
import { uiCopy } from "@/lib/ui/copy";

export function Nav() {
  return (
    <header className="site-nav">
      <nav className="site-nav-inner" aria-label="Main">
        <Link href="/" className="da-brand-link">
          <DirectActionBrand />
        </Link>
        <ul className="site-nav-actions">
          <li>
            <Link href="/leaderboard" className="nav-link">
              {uiCopy.nav.leaderboard}
            </Link>
          </li>
          <li>
            <Link href="/profile" className="nav-link">
              {uiCopy.nav.profile}
            </Link>
          </li>
          <li>
            <AuthButtons />
          </li>
          <li>
            <Link href="/games/new" className="btn btn-primary">
              {uiCopy.nav.postGame}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
