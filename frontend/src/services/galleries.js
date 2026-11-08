import axios from "./axios";

export const getGalleries = () => {
  return axios.get("/api/galleries.php", {
    params: { format: "json" },
  });
};

export const getGallery = (slug) => {
  return axios.get("/api/galleries.php", {
    params: { format: "json", slug },
  });
};
