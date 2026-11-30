import { uiCopy } from "@/lib/ui/copy";

type Props = {
  className?: string;
};

/** The mark and "Direct Action Games" wordmark. The mark is tinted with a CSS mask (see .da-brand-mark). */
export function DirectActionBrand({ className = "" }: Props) {
  const { clanName, productName } = uiCopy.brand;

  return (
    <span className={`da-brand ${className}`.trim()}>
      <span className="da-brand-mark" aria-hidden />
      <span className="da-brand-wordmark" aria-hidden>
        {clanName} <span className="da-brand-suffix">Games</span>
      </span>
      <span className="sr-only">{productName}</span>
    </span>
  );
}
