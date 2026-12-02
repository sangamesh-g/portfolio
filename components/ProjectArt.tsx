const art = [
  ["repo.search", "query", "retrieve", "review"],
  ["appointment.slot", "09:00", "09:30", "10:00"],
  ["service.mesh", "gateway", "auth", "service"],
];

export default function ProjectArt({index}:{index:number}) {
  const [title,...labels] = art[index];
  return <div className={`build-art art-${index}`} aria-hidden="true"><div className="mini-window"><div className="mini-title"><i/> {title}</div><div className="mini-body">{labels.map((label,i)=><div key={label}><span>{["◇","◎","↳"][i]}</span>{label}<b/></div>)}</div></div></div>;
}
