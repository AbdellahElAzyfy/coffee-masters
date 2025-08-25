import { loadMenu } from "./services/Menu.js";
import Store from "./services/Store.js";
import Router from "./services/Router.js";
import MenuPage from "./components/MenuPage.js";
import DetailsPage from "./components/DetailsPage.js";
import OrderPage from "./components/OrderPage.js";
import ProductItem from "./components/ProductItem.js";
import CartItem from "./components/CartItem.js";

window.app = {};
app.store = Store;
app.router = Router;

window.addEventListener("DOMContentLoaded", () => {
  app.router.init();
  loadMenu();
});

window.addEventListener("appcartchange", function updateCartBadge() {
  const badge = document.getElementById("badge");
  const cartQty = app.store.cart.reduce((acc, item) => acc + item.quantity, 0);
  badge.textContent = cartQty;
  badge.hidden = cartQty == 0;
});
