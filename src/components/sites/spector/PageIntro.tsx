export function PageIntro({
  kicker,
  title,
  sub,
  meta,
}: {
  kicker: string;
  title: string[];
  sub?: string;
  meta?: { label: string; value: string }[];
}) {
  return (
    <header className="sp-page-head sp-grain">
      <div className="sp-page-head-inner">
        <p className="sp-page-kicker sp-t-12 sp-up">{kicker}</p>
        <h1 className="sp-display sp-page-title">
          {title.map((line, index) => (
            <span
              key={line}
              className="sp-mask"
              data-reveal
              style={{ ["--d" as string]: `${index * 0.07}s` }}
            >
              <span>{line}</span>
            </span>
          ))}
        </h1>
        {sub ? <p className="sp-page-sub">{sub}</p> : null}
        {meta?.length ? (
          <div className="sp-page-meta">
            {meta.map((item) => (
              <div key={item.label} className="sp-meta-item">
                <span className="sp-meta-label">{item.label}</span>
                <span className="sp-meta-value">{item.value}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </header>
  );
}
