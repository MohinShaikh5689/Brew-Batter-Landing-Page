import { useState } from "react";
import { Search } from "lucide-react";
import { menu } from "@/menu";

const categories = menu.flat();
const sections = [
  { name: "Food", entries: menu[0] },
  { name: "Desserts", entries: menu[1].slice(0, 3) },
  { name: "Drinks", entries: menu[1].slice(3) },
];

export default function MenuSection() {
  const [section, setSection] = useState(sections[0]);
  const [query, setQuery] = useState("");
  const search = query.toLowerCase().trim();
  const terms = search.split(/\s+/);
  const results = search ? categories.map(category => ({
    ...category,
    items: category.items.filter(item => {
      const text = [category.title, item.name, item.note].join(" ").toLowerCase();
      return terms.every(term => text.includes(term));
    }),
  })).filter(category => category.items.length) : section.entries;

  return (
    <section id="menu" className="wrap band">
      <div className="menu-head">
        <h2>The menu</h2>
        <label className="search">
          <Search size={20} />
          <input type="search" aria-label="Search all menu items" placeholder="Search all items"
            value={query} onChange={event => setQuery(event.target.value)} />
        </label>
      </div>
      <div className="filters">
        {sections.map(group => (
          <button key={group.name} aria-pressed={!search && section === group}
            onClick={() => { setQuery(""); setSection(group); }}>
            {group.name}
          </button>
        ))}
      </div>
      {search && <p role="status" className="results">
        {results.length ? "Matches across the full menu" : "No matches. Try another dish or drink."}
        <button onClick={() => setQuery("")}>Clear search</button>
      </p>}
      <div className="menu-list">
        {[0, 1].map(column => (
          <div key={column}>
            {results.filter((_, i) => i % 2 === column).map(({ title, sizes, items }, position) => (
              <details key={title + Boolean(search)} open={Boolean(search) || position === 0}>
                <summary>{title}</summary>
                <table aria-label={title}>
                  <thead>
                    <tr>
                      <th scope="col"><span className="sr-only">Item</span></th>
                      {sizes.map(size => <th scope="col" key={size}>{size}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {items.map(({ name, prices, note }) => (
                      <tr key={name}>
                        <th scope="row">{name}{note && <small>{note}</small>}</th>
                        {prices.map((price, i) => <td key={sizes[i]}>₹{price}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </details>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
