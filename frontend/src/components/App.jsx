import { useState, useEffect } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import Header from './Header/Header.jsx';
import Main from './Main/Main.jsx';
import Footer from './Footer/Footer.jsx';
import Login from './Login.jsx';
import Register from './Register.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import InfoTooltip from './InfoTooltip.jsx';
import api from '@utils/api.js';
import * as auth from '@utils/auth.js';
import { getToken, removeToken, setToken } from '@utils/token.js';
import CurrentUserContext from '@contexts/CurrentUserContext.js';
function App() {
  const navigate = useNavigate();
  const [popup, setPopup] = useState(null);
  const [currentUser, setCurrentUser] = useState({});
  const [userEmail, setUserEmail] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAuthChecked, setIsAuthChecked] = useState(false);
  const [tooltip, setTooltip] = useState({ isOpen: false, isSuccess: false });
  const [ isLoading, setIsLoading] = useState(false);
  const [cards, setCards] = useState([]);
  const [disabled, setDisabled] = useState(true);

  function handleOpenPopup(popup) {
    setPopup(popup);
  }
  
  function handleClosePopup() {
    setPopup(null);
  }

  useEffect(() => {
    const token = getToken();

    if (!token) {
      setIsAuthChecked(true);
      return;
    }

    api.setToken(token);

    auth.getUserInfo(token)
      .then((data) => {
        setUserEmail(data.email);
        setCurrentUser(data);
        setIsLoggedIn(true);
      })
      .catch((error) => {
        console.error(error);
        removeToken();
        api.clearToken();
      })
      .finally(() => setIsAuthChecked(true));
  }, []);

  useEffect(() => {
    if (!isLoggedIn) {
      setCurrentUser({});
      setCards([]);
      return;
    }

    const getUserData = async () => {
      try {
        const data = await api.getUserInfo();
        setCurrentUser(data);
        setUserEmail(data.email);
      } catch (error) {
        console.error(error);
      }
    };
  
    const getInitialCardsData = async () => {
      try {
        const cards = await api.getInitialCards();
        setCards(cards);
      } catch (error) {
        console.error(error);
      }
    };
  
    getUserData();
    getInitialCardsData();
  }, [isLoggedIn]);

  async function handleRegister({ email, password }) {
    try {
      await auth.register(email, password);
      setTooltip({ isOpen: true, isSuccess: true });
      navigate("/signin", { replace: true });
    } catch (error) {
      console.error(error);
      setTooltip({ isOpen: true, isSuccess: false });
    }
  }

  async function handleLogin({ email, password }) {
    const { token } = await auth.authorize(email, password);

    setToken(token);
    api.setToken(token);
    const data = await auth.getUserInfo(token);
    setUserEmail(data.email);
    setCurrentUser(data);
    setIsLoggedIn(true);
    navigate("/", { replace: true });
  }

  function handleSignOut() {
    removeToken();
    api.clearToken();
    setIsLoggedIn(false);
    setUserEmail("");
    navigate("/signin", { replace: true });
  }

  function handleCloseTooltip() {
    setTooltip({ isOpen: false, isSuccess: false });
  }

  async function handleCardLike(card) {
    const isLiked = card.isLiked;
  
    await api.changeLikeCardStatus(card._id, !isLiked).then((newCard) => {
      setCards((state) => state.map((currentCard) => currentCard._id === card._id ? newCard : currentCard));
    }).catch((error) => console.error(error));
  }

  async function handleCardDelete(cardId) {
    try {
      setIsLoading(true);
      const isId = cardId;
      await api.removeCard(isId);
      
      setCards((state) => state.filter((card) => card._id !== isId));
      setTimeout(() => {
        setIsLoading(false);
        handleClosePopup();
      }, 2000);
    } catch (error) {
      console.error(error);
    }
  } 

  const handleUpdateUser = (name, about) => {
    (async () => {
      setIsLoading(true);
      await api.setUserInfo(name, about).then((newData) => {
      setCurrentUser(newData);
      setTimeout(() => {
        handleClosePopup();
        setIsLoading(false);
      }, 2000);
      });
    })();
  };

  const handleUpdateAvatar = (data) => {
    (async () => {
      setIsLoading(true);
      await api.updateAvatar(data).then((newData) => {
        setCurrentUser(newData);
        setTimeout(() => {
          handleClosePopup();
          setIsLoading(false);
        }, 2000);
      });
    })();
  };

  const handleAddPlaceSubmit = (data) => {
    (async () => {
      setIsLoading(true);
      await api.addCard(data).then((newCard) => {
        setCards([newCard, ...cards]);
        setTimeout(() => {
          handleClosePopup();
          setIsLoading(false);
        }, 2000);
      });
    })();
  };
  

  return (
    <CurrentUserContext.Provider value={{currentUser, handleUpdateUser, handleUpdateAvatar, handleAddPlaceSubmit, isLoading, disabled, setDisabled}}>
      <div className='page'>
        <Header isLoggedIn={isLoggedIn} userEmail={userEmail} onSignOut={handleSignOut} />
        {isAuthChecked && (
          <Routes>
            <Route
              path="/"
              element={(
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <Main
                    onOpenPopup={handleOpenPopup}
                    onClosePopup={handleClosePopup}
                    popup={popup}
                    cards={cards}
                    onCardLike={handleCardLike}
                    onCardDelete={handleCardDelete}
                  />
                  <Footer />
                </ProtectedRoute>
              )}
            />
            <Route
              path="/signin"
              element={isLoggedIn ? <Navigate to="/" replace /> : <Login onLogin={handleLogin} />}
            />
            <Route
              path="/signup"
              element={isLoggedIn ? <Navigate to="/" replace /> : <Register onRegister={handleRegister} />}
            />
            <Route
              path="*"
              element={<Navigate to={isLoggedIn ? "/" : "/signin"} replace />}
            />
          </Routes>
        )}
        <InfoTooltip
          isOpen={tooltip.isOpen}
          isSuccess={tooltip.isSuccess}
          onClose={handleCloseTooltip}
        />
      </div>
    </CurrentUserContext.Provider>
  )
}

export default App
