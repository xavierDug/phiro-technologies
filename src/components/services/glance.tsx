/** One "at a glance" fact: "From **$790**" renders the starred run in ink, the rest muted. */
export function Glance({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/).map((part, i) =>
        i % 2 === 1 ? (
          <b key={i} className="font-medium text-ink">
            {part}
          </b>
        ) : (
          part
        )
      )}
    </>
  );
}
