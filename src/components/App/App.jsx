import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import CurrentUserContext from "../../contexts/CurrentUserContext";
import ProtectedRoute from "../ProtectedRoute/ProtectedRoute.jsx";

import Main from "../Main/Main";
import SavedNews from "../SavedNews/SavedNews";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

// Modals layer
import LoginModal from "../LoginModal/LoginModal";
import RegisterModal from "../RegisterModal/RegisterModal";

// API utilities
import { searchNews } from "../../utils/NewsAPI.js";
import { register, authorize, checkToken } from "../../utils/auth.js";
import {
  getSavedArticles,
  saveArticle,
  deleteArticle,
} from "../../utils/MainApi.js";
import "./App.css";

function App() {
  // --- Global Auth & User State ---
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(() =>
    Boolean(localStorage.getItem("jwt")),
  );

  // --- Core Layout & Search Engine UI State ---
  const [articles, setArticles] = useState([]);
  const [isNewsLoading, setIsNewsLoading] = useState(false);
  const [isFormLoading, setIsFormLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [visibleCount, setVisibleCount] = useState(3);

  // --- Structural Context Modals Layer ---
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [isRegistrationSuccess, setIsRegistrationSuccess] = useState(false);
  const [serverError, setServerError] = useState("");

  // --- Saved Cards Persistence Layer ---
  const [savedArticles, setSavedArticles] = useState([]);
  const [currentKeyword, setCurrentKeyword] = useState("");

  // --- Check JWT in localStorage on Initial Load (GET /users/me & GET /articles) ---
  useEffect(() => {
    const token = localStorage.getItem("jwt");
    if (!token) return;

    Promise.all([checkToken(token), getSavedArticles(token)])
      .then(([userData, userArticles]) => {
        setCurrentUser(userData);
        setIsLoggedIn(true);
        setSavedArticles(userArticles);
      })
      .catch((err) => {
        console.error("Session verification failed:", err);
        localStorage.removeItem("jwt");
        setIsLoggedIn(false);
        setCurrentUser(null);
      })
      .finally(() => {
        setIsAuthLoading(false);
      });
  }, []);

  // --- Modal Navigation State Controls ---
  const handleSignInClick = () => {
    setServerError("");
    setIsRegistrationSuccess(false);
    setIsRegisterModalOpen(false);
    setIsLoginModalOpen(true);
  };

  const handleRegisterClick = () => {
    setServerError("");
    setIsLoginModalOpen(false);
    setIsRegisterModalOpen(true);
  };

  const closeAllModals = () => {
    setServerError("");
    setIsLoginModalOpen(false);
    setIsRegisterModalOpen(false);
    setIsRegistrationSuccess(false);
  };

  // --- NewsAPI Search Handler ---
  const handleSearchSubmit = (keyword) => {
    setIsNewsLoading(true);
    setHasSearched(true);
    setSearchError("");
    setArticles([]);
    setVisibleCount(3);
    setCurrentKeyword(keyword);

    searchNews(keyword)
      .then((data) => {
        if (data.articles) {
          const mappedArticles = data.articles.map((apiArticle) => {
            const matchedSaved = savedArticles.find(
              (saved) => (saved.link || saved.url) === apiArticle.url,
            );
            return {
              ...apiArticle,
              isSaved: Boolean(matchedSaved),
              _id: matchedSaved?._id,
            };
          });
          setArticles(mappedArticles);
        }
      })
      .catch((err) => {
        console.error(err);
        setSearchError(
          "Sorry, something went wrong during the request. Please try again later.",
        );
      })
      .finally(() => {
        setIsNewsLoading(false);
      });
  };

  // --- Card State Mutators & Pagination Handlers ---
  const handleShowMore = () => {
    setVisibleCount((prevCount) => prevCount + 3);
  };

  const handleCardDelete = (card) => {
    const token = localStorage.getItem("jwt");
    const targetUrl = card.link || card.url;
    const savedMatch = savedArticles.find(
      (item) => (item.link || item.url) === targetUrl,
    );
    const articleId = card._id || savedMatch?._id;

    if (!token || !articleId) return;

    deleteArticle(articleId, token)
      .then(() => {
        setSavedArticles((prev) =>
          prev.filter((item) => item._id !== articleId),
        );
        setArticles((prev) =>
          prev.map((item) =>
            item.url === targetUrl
              ? { ...item, isSaved: false, _id: undefined }
              : item,
          ),
        );
      })
      .catch((err) => console.error("Failed to delete article:", err));
  };

  const handleCardSave = (card) => {
    if (!isLoggedIn) {
      handleSignInClick();
      return;
    }

    if (card.isSaved) {
      handleCardDelete(card);
      return;
    }

    const token = localStorage.getItem("jwt");
    if (!token) return;

    const articlePayload = {
      ...card,
      keyword: currentKeyword || "General",
    };

    saveArticle(articlePayload, token)
      .then((createdArticle) => {
        setSavedArticles((prev) => [createdArticle, ...prev]);
        setArticles((prev) =>
          prev.map((item) =>
            item.url === card.url
              ? { ...item, isSaved: true, _id: createdArticle._id }
              : item,
          ),
        );
      })
      .catch((err) => console.error("Failed to save article:", err));
  };

  // --- Asynchronous Login & Registration Handlers ---
  const handleLoginSubmit = (values) => {
    setIsFormLoading(true);
    setServerError("");

    authorize({ email: values.email, password: values.password })
      .then((res) => {
        if (res.token) {
          localStorage.setItem("jwt", res.token);
          return Promise.all([
            checkToken(res.token),
            getSavedArticles(res.token),
          ]);
        }
        return Promise.reject("No token received from server");
      })
      .then(([userData, userArticles]) => {
        setCurrentUser(userData);
        setIsLoggedIn(true);
        setSavedArticles(userArticles);
        closeAllModals();
      })
      .catch((err) => {
        console.error("Login failed:", err);
        setServerError("Incorrect email or password");
      })
      .finally(() => {
        setIsFormLoading(false);
      });
  };

  const handleRegisterSubmit = (values) => {
    setIsFormLoading(true);
    setServerError("");

    register({
      name: values.name,
      email: values.email,
      password: values.password,
    })
      .then(() => {
        setIsRegisterModalOpen(false);
        setIsRegistrationSuccess(true);
      })
      .catch((err) => {
        console.error("Registration failed:", err);
        setServerError("This email is already unavailable or invalid");
      })
      .finally(() => {
        setIsFormLoading(false);
      });
  };

  const handleLogoutClick = () => {
    localStorage.removeItem("jwt");
    setIsLoggedIn(false);
    setCurrentUser(null);
    setSavedArticles([]);
    setArticles((prev) =>
      prev.map((item) => ({ ...item, isSaved: false, _id: undefined })),
    );
  };

  if (isAuthLoading) {
    return <div className="page__loading">Loading layout...</div>;
  }

  return (
    <CurrentUserContext.Provider value={currentUser}>
      <div className="page">
        <Header
          isLoggedIn={isLoggedIn}
          userName={currentUser?.name}
          onLogoutClick={handleLogoutClick}
          onSignInClick={handleSignInClick}
        />

        <Routes>
          <Route
            path="/"
            element={
              <Main
                onSearchSubmit={handleSearchSubmit}
                onShowMore={handleShowMore}
                cards={articles}
                isLoading={isNewsLoading}
                hasSearched={hasSearched}
                searchError={searchError}
                visibleCount={visibleCount}
                onCardSave={handleCardSave}
                onCardDelete={handleCardDelete}
                isLoggedIn={isLoggedIn}
                onAuthModalOpen={handleSignInClick}
              />
            }
          />

          <Route
            path="/saved-news"
            element={
              <ProtectedRoute
                isLoggedIn={isLoggedIn}
                onOpenAuthModal={handleSignInClick}
              >
                <SavedNews
                  savedCards={savedArticles}
                  onCardDelete={handleCardDelete}
                  isLoggedIn={isLoggedIn}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <Footer />

        {/* --- Overlay Modals Injection Layer --- */}
        {isLoginModalOpen && (
          <LoginModal
            isOpen={isLoginModalOpen}
            onClose={closeAllModals}
            onSubmit={handleLoginSubmit}
            onRedirectClick={handleRegisterClick}
            isLoading={isFormLoading}
            serverError={serverError}
          />
        )}

        {(isRegisterModalOpen || isRegistrationSuccess) && (
          <RegisterModal
            isOpen={isRegisterModalOpen || isRegistrationSuccess}
            onClose={closeAllModals}
            onRegister={handleRegisterSubmit}
            handleAltClick={handleSignInClick}
            onSignInLinkClick={handleSignInClick}
            isRegistrationSuccess={isRegistrationSuccess}
            serverError={serverError}
            isLoading={isFormLoading}
          />
        )}
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;
