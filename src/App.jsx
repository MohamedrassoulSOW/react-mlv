export default App;
export { Lego };
function App() {
  return (
    <div className="p-4 flex flex-col gap-4">
      <Lego color="green" size="small">
        <h1 className="text-white font-bold">Bonjour</h1>
      </Lego>
      <Lego color="yellow" size="large">
        <h1 className="text-white font-bold">, Tout </h1>
      </Lego>
      <Lego color="red" size="medium">
        <h1 className="text-white font-bold">Le </h1>
      </Lego>
      <Lego color="blue" size="large">
        <h1 className="text-white font-bold">Monde </h1>
      </Lego>
      <Lego color="blank" size="small">
        <button
          className="text-white font-bold"
          onClick={() => alert("Button clicked!")}
        >
          click me
        </button>
      </Lego>
    </div>
  );
}

const colors = {
  red: "bg-red-500",
  yellow: "bg-yellow-500",
  green: "bg-green-500",
  blue: "bg-blue-500",
  blank: "bg-gray-500",
};

const sizes = {
  small: "h-8 w-16",
  medium: "h-16 w-32",
  large: "h-24 w-48",
};

function Lego({ color = "blank", size = "medium", children }) {
  const [value, setValue] = useState(0);
  return (
    <div
      className={`rounded-lg flex items-center justify-center ${colors[color]} ${sizes[size]}`}
    >
      {value}
      {children}
    </div>
  );
}

/*
function Lego(props) {
  let classes = "h-16 w-32 rounded-lg flex items-center justify-center";

  if (props.color === "red") {
    classes += " bg-red-500";
  } else if (props.color === "green") {
    classes += " bg-green-500";
  } else {
    classes += " bg-blue-500";
  }
  return (
    <div className={classes}>
      <h1 className="text-white font-bold">Bonjour !</h1>
    </div>
  );
}
*/
