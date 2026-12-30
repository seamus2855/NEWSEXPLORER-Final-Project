const BASE_URL = "https://newsexplorer-api-847644212119.us-east1.run.app";

const checkResponse = (res) => {
  if (res.ok) {
    return res.json();
  }
  return Promise.reject(`Error: ${res.status}`);
};

export const getSavedArticles = (token) => {
  return fetch(`${BASE_URL}/articles`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  }).then(checkResponse);
};

export const saveArticle = (article, token) => {
  const payload = {
    keyword: article.keyword || "General",
    title: article.title || "Untitled",
    text: article.text || article.description || article.content || "No description available.",
    date: article.date || article.publishedAt || new Date().toISOString(),
    source: typeof article.source === "object" ? article.source?.name || "Unknown" : article.source || "Unknown",
    link: article.link || article.url,
    image: article.image || article.urlToImage || "https://placehold.co",
  };

  return fetch(`${BASE_URL}/articles`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  }).then(checkResponse);
};

export const deleteArticle = (articleId, token) => {
  return fetch(`${BASE_URL}/articles/${articleId}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  }).then(checkResponse);
};
