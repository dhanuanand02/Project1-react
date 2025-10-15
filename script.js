
const container = document.createElement("div");
container.id = "hero_page"; // give it an ID
document.body.appendChild(container); // add it to the page

// Create React element
const heading = React.createElement(
  "div",
  { id: "header" },
  [
    React.createElement("h1", {}, "hello vanakkam"),
    React.createElement("h2", {}, "hello people")
  ]
);

// Create root and render
const root = ReactDOM.createRoot(document.getElementById("hero_page"));
root.render(heading);