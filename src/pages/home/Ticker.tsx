import { TOOLS } from "../../lib/data";

export function Ticker() {
  const names = TOOLS.map((tool) => tool.name);
  const row = [...names, ...names];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {row.map((name, index) => (
          <span className="ticker__item" key={`${name}-${index}`}>
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
