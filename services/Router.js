const Router = {
  init() {
    document.querySelectorAll("a.navlink").forEach((link) => {
      link.addEventListener("click", function handleLinkClick(event) {
        event.preventDefault();
        const href = event.target.getAttribute("href");
        Router.go(href);
      });
    });

    window.addEventListener("popstate", function handleUrlChange(event) {
      Router.go(event.state.route, false);
    });

    Router.go(location.pathname);
  },

  go(route, addToHistory = true) {
    console.log(`Going to route ${route}`);

    if (addToHistory) {
      history.pushState({ route }, null, route);
    }

    let pageElement = null;
    switch (route) {
      case "/":
        pageElement = document.createElement("h1");
        pageElement.textContent = "Menu";
        break;

      case "/order":
        pageElement = document.createElement("h1");
        pageElement.textContent = "Order";
        break;

      default:
        if (route.startsWith("/product-")) {
          const paramId = route.split("-")[1];
          pageElement = document.createElement("h1");
          pageElement.textContent = `Details of product ${paramId}`;
          pageElement.dataset.id = paramId;
        }
    }

    const main = document.querySelector("main");
    main.innerHTML = "";
    main.appendChild(pageElement);
    window.scrollX = 0;
    window.scrollY = 0;
  },
};

export default Router;
