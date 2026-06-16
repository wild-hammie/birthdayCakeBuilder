import { useEffect, useState } from "react";

const cakes = [
  "strawberry",
  "chocolate",
  "vanilla",
  "redvelvet",
  "mango",
  "lemon",
  "blueberry",
  "mocha",
  "fishy-grassy",
  "mint choco",
];

const frostings = [
  { name: "Strawberry", file: "strawberry frosting.png" },
  { name: "Buttercream", file: "buttercream frosting.png" },
  { name: "Blueberry", file: "blueberry frosting.png" },
  { name: "Chocolate", file: "chocolate frosting.png" },
  { name: "Coffee", file: "coffee frosting.png" },
  { name: "Mint", file: "mint frosting.png" },
  { name: "Red", file: "red frosting.png" },
];

const garnishes = [
  {
    name: "Vibrant Strawberry",
    file: "vibrant strawberry garnish.png",
  },
  {
    name: "Radium",
    file: "radium garnish.png",
  },
];

const finalTouches = [
  {
    name: "Cherry On Top",
    file: "cherry on top.png",
  },
  {
    name: "Tux",
    file: "tux.png",
  },
];

export default function Builder() {
  const [state, setState] = useState({
    cake: "",
    frosting: "",
    garnish: "",
    finalTouch: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("cake-builder");

    if (saved) {
      setState(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "cake-builder",
      JSON.stringify(state)
    );
  }, [state]);

  const resetCake = () => {
    const empty = {
      cake: "",
      frosting: "",
      garnish: "",
      finalTouch: "",
    };

    setState(empty);
    localStorage.removeItem("cake-builder");
  };

  return (
    <div className="builder">
      <div className="panel">

        <h2>Cake</h2>

        {cakes.map((cake) => (
          <button
            key={cake}
            onClick={() =>
              setState({
                ...state,
                cake,
              })
            }
          >
            {cake}
          </button>
        ))}

        <hr />

        <h2>Frosting</h2>

        <button
          onClick={() =>
            setState({
              ...state,
              frosting: "",
            })
          }
        >
          No Frosting
        </button>

        {frostings.map((f) => (
          <button
            key={f.file}
            onClick={() =>
              setState({
                ...state,
                frosting: f.file,
              })
            }
          >
            {f.name}
          </button>
        ))}

        <hr />

        <h2>Garnish</h2>

        <button
          onClick={() =>
            setState({
              ...state,
              garnish: "",
            })
          }
        >
          No Garnish
        </button>

        {garnishes.map((g) => (
          <button
            key={g.file}
            onClick={() =>
              setState({
                ...state,
                garnish: g.file,
              })
            }
          >
            {g.name}
          </button>
        ))}

        <hr />

        <h2>✨ Final Touch</h2>

        <button
          onClick={() =>
            setState({
              ...state,
              finalTouch: "",
            })
          }
        >
          No Final Touch
        </button>

        {finalTouches.map((f) => (
          <button
            key={f.file}
            onClick={() =>
              setState({
                ...state,
                finalTouch: f.file,
              })
            }
          >
            {f.name}
          </button>
        ))}

        <hr />

        <button onClick={resetCake}>
          🔄 Reset Cake
        </button>

      </div>

      <div className="preview">
        <div className="cake-stack">

          {state.cake && (
            <img
              src={`/assets/cakes/${state.cake} cake.png`}
              alt="cake"
              className="layer cake"
            />
          )}


          {state.garnish && (
            <img
              src={`/assets/garnishes/${state.garnish}`}
              alt="garnish"
              className="layer garnish"
            />
          )}

          {state.frosting && (
            <img
              src={`/assets/frostings/${state.frosting}`}
              alt="frosting"
              className="layer frosting"
            />
          )}

          {state.finalTouch && (
            <img
              src={`/assets/final touch/${state.finalTouch}`}
              alt="final touch"
              className="layer final-touch"
            />
          )}

        </div>
      </div>
    </div>
  );
}
