import { apiRequest } from "./api";

export async function addArticle(article) {
  return await apiRequest("/api/article", {
    method: "POST",
    body: JSON.stringify(article),
  });
}

export async function getArticles() {
  return await apiRequest("/api/article", {
    method: "GET",
  });
}

export async function getArticle(id) {
  return await apiRequest(`/api/article/${id}`, {
    method: "GET",
  });
}

export async function updateArticle(id, title, content) {
  const article = {
    title: title.trim(),
    content: content.trim(),
  };

  return await apiRequest(`/api/article/${id}`, {
    method: "PUT",
    body: JSON.stringify(article),
  });
}

export async function deleteArticle(id) {
  return await apiRequest(`/api/article/${id}`, {
    method: "DELETE",
  });
}
