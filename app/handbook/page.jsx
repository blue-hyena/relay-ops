import Guide from "../guide";
export default function Handbook() {
  return (
    <div className="book">
      {[0, 1, 2, 3].map((i) => (
        <Guide i={i} key={i} />
      ))}
    </div>
  );
}
