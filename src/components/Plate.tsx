/** A Budapest street sign: district on top, street below. */
export function Plate({ top, name }: { top: string; name: string }) {
  return (
    <div className="plate">
      <small>{top}</small>
      <b>{name.replace(/-/g, '-\u2060')}</b>
    </div>
  );
}
