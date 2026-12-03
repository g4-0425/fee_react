import { useState } from "react";

function Page2() {
  const [option, setOption] = useState("Option 1");

  return (
    <div className="page2-layout">

      <aside className="sidebar">
        <h2>Sidebar</h2>

        <label>Select Option</label>

        <select
          value={option}
          onChange={(e) => setOption(e.target.value)}
        >
          <option value="Option 1">Option 1</option>
          <option value="Option 2">Option 2</option>
          <option value="Option 3">Option 3</option>
        </select>

        <p>Selected: {option}</p>
      </aside>

      <section className="page2-display">
        <h1>Page 2</h1>
        <p>You selected: {option}</p>
      </section>

    </div>
  );
}

export default Page2;