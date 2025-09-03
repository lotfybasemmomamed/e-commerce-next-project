const { default: axiosClient } = require("./axiosClient");

const addToCart = (cartItem) => axiosClient.post("/carts", { data: cartItem });
const getapiCart = (userName) => axiosClient.post("/carts");
const getApiCartByUserName = (userName) =>
  axiosClient.get(
    `/carts?filters[userName][$eq]=${encodeURIComponent(
      userName
    )}&populate[products][populate]=image`
  );
const deleteCartItemById = (id) => axiosClient.delete(`/carts/${id}`);

export default {
  addToCart,
  getApiCartByUserName,
  deleteCartItemById
};
