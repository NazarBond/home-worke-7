import { products } from "../data";
import template from "./products.hbs";

const list = document.querySelector("#products-list");

let items = [...products];

function render() {
  list.innerHTML = template(items);
}

render();

list.addEventListener("click", (event) => {
  if (!event.target.classList.contains("delete-btn")) return;

  const id = Number(event.target.dataset.id);

  items = items.filter((item) => item.id !== id);

  render();
});
