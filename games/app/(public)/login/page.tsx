import { PageHeading } from "@/components/PageHeading";
import { LoginForm } from "./LoginForm";
import { uiCopy } from "@/lib/ui/copy";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  return (
    <section className="narrow narrow--sm">
      <PageHeading lead={uiCopy.login.title} />
      <p className="page-lede">{uiCopy.login.body}</p>
      <LoginForm nextPath={next} />
    </section>
  );
}
