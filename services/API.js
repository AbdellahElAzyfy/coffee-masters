const API = {
  url: "/data/menu.json",
  async fetchMenu() {
    const response = await fetch(API.url);
    return await response.json();
  },
};

export default API;
