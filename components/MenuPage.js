export default class MenuPage extends HTMLElement {
  constructor() {
    super();

    this.root = this.attachShadow({ mode: "open" });

    const style = document.createElement("style");
    this.root.appendChild(style);

    async function loadCSS() {
      const res = await fetch("/components/MenuPage.css");
      const css = await res.text();
      style.textContent = css;
    }
    loadCSS();
  }

  connectedCallback() {
    const template = document.getElementById("menu-page-template");
    const content = template.content.cloneNode(true);
    this.root.appendChild(content);

    window.addEventListener("appmenuchange", () => this.render());
    this.render();
  }

  render() {
    const menuUl = this.root.getElementById("menu");

    if (app.store.menu) {
      menuUl.innerHTML = "";
      for (let category of app.store.menu) {
        const liCategory = document.createElement("li");
        liCategory.innerHTML = `
        <h3>${category.name}</h3>
        <ul class="category"></ul>
        `;
        menuUl.appendChild(liCategory);

        category.products.forEach((product) => {
          const productItem = document.createElement("product-item");
          productItem.dataset.id = product.id;
          liCategory.querySelector("ul.category").appendChild(productItem);
        });
      }
    } else {
      menuUl.innerHTML = "Loading...";
    }
  }
}

customElements.define("menu-page", MenuPage);
