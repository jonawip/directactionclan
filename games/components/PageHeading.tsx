type Props = {
  /** Plain part of the heading. */
  lead: string;
  /** Optional closing words, set in red italic. */
  accent?: string;
  id?: string;
};

export function PageHeading({ lead, accent, id }: Props) {
  return (
    <h1 id={id} className="page-heading">
      {lead}
      {accent ? (
        <>
          {" "}
          <em>{accent}</em>
        </>
      ) : null}
    </h1>
  );
}
