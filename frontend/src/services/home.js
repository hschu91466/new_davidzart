import axios from "./axios";

export const getHomeImages = () => {
  return axios.get("/api/home-images.php");
};
