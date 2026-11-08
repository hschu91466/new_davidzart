import axios from "./axios";

export const approveComment = (commentId) => {
  return axios.post("/api/comments/approve.php", { comment_id: commentId });
};

export const getAdminComments = () => {
  return axios.get("/api/comments/admin-list.php?status=pending");
};

export const listComments = (contentId) => {
  return axios.get("/api/comments/list.php", {
    params: { content_id: contentId },
  });
};

export const createComment = (comment) => {
  return axios.post("/api/comments/create.php", comment);
};
