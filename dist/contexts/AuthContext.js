"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useAuth = exports.AuthProvider = void 0;
var _react = _interopRequireWildcard(require("react"));
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
const AuthContext = /*#__PURE__*/(0, _react.createContext)({});
const AuthProvider = ({
  children
}) => {
  const [user, setUser] = (0, _react.useState)(null);
  const [token, setToken] = (0, _react.useState)(null);
  const [loading, setLoading] = (0, _react.useState)(true);
  (0, _react.useEffect)(() => {
    let savedToken, savedUser;
    savedToken = localStorage.getItem('ACCESS_TOKEN');
    savedUser = localStorage.getItem('AUTH_USER');
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);
  const login = (userData, token) => {
    setUser(userData);
    setToken(token);
    localStorage.setItem('ACCESS_TOKEN', token);
    localStorage.setItem('AUTH_USER', JSON.stringify(userData));
  };
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('ACCESS_TOKEN');
    localStorage.removeItem('AUTH_USER');
  };
  const formatDate = dateString => {
    const date = new Date(dateString);
    const weekday = date.toLocaleString('en-US', {
      weekday: 'short'
    });
    const month = date.toLocaleString('en-US', {
      month: 'short'
    });
    const day = date.getDate().toString().padStart(2, '0');
    const year = date.getFullYear();
    const time = date.toLocaleString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
    return `${weekday}, ${month} ${day} ${year} at ${time}`;
  };
  const updateFavorites = favourite_stores => {
    let user;
    user = JSON.parse(localStorage.getItem("AUTH_USER"));
    user = {
      ...user,
      favourite_stores: favourite_stores
    };
    localStorage.setItem("AUTH_USER", JSON.stringify(user));
  };
  function getVisitorId() {
    let visitorId = localStorage.getItem("visitor_id");
    if (!visitorId) {
      visitorId = crypto.randomUUID();
      localStorage.setItem("visitor_id", visitorId);
    }
    return visitorId;
  }
  return /*#__PURE__*/_react.default.createElement(AuthContext.Provider, {
    value: {
      user,
      token,
      login,
      logout,
      loading,
      formatDate,
      updateFavorites,
      getVisitorId
    }
  }, children);
};
exports.AuthProvider = AuthProvider;
const useAuth = () => (0, _react.useContext)(AuthContext);

//   import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
// import axiosClient from '../axios-client';

// const AuthContext = createContext({});

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [token, setToken] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const fetchCurrentUser = useCallback(async (authToken) => {
//     if (!authToken) {
//       setUser(null);
//       return null;
//     }

//     try {
//       const { data } = await axiosClient.get('/me', {
//         headers: { Authorization: `Bearer ${authToken}` },
//       });
//       setUser(data);
//       return data;
//     } catch (err) {
//       if (err.response?.status === 401) {
//         localStorage.removeItem('ACCESS_TOKEN');
//         setToken(null);
//       }
//       console.error('Error fetching current user:', err.response?.data || err.message);
//       setUser(null);
//       return null;
//     }
//   }, []);

//   useEffect(() => {
//     const savedToken = localStorage.getItem('ACCESS_TOKEN');
//     if (savedToken) {
//       setToken(savedToken);
//       fetchCurrentUser(savedToken).finally(() => setLoading(false));
//     } else {
//       setLoading(false);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const login = async (userData, authToken) => {
//     setToken(authToken);
//     localStorage.setItem('ACCESS_TOKEN', authToken);
//     // userData from the login/signup response is used for the immediate
//     // post-auth redirect (e.g. RoleRedirector checking user.role right
//     // away); fetchCurrentUser then reconciles it against the server copy
//     // in case the login payload is ever thinner than /me.
//     setUser(userData);
//     return fetchCurrentUser(authToken);
//   };

//   const logout = () => {
//     setUser(null);
//     setToken(null);
//     localStorage.removeItem('ACCESS_TOKEN');
//   };

//   const refreshUser = () => fetchCurrentUser(token || localStorage.getItem('ACCESS_TOKEN'));

//   const formatDate = (dateString) => {
//     const date = new Date(dateString);

//     const weekday = date.toLocaleString('en-US', { weekday: 'short' });
//     const month = date.toLocaleString('en-US', { month: 'short' });
//     const day = date.getDate().toString().padStart(2, '0');
//     const year = date.getFullYear();
//     const time = date.toLocaleString('en-US', {
//       hour: '2-digit',
//       minute: '2-digit',
//       hour12: true,
//     });

//     return `${weekday}, ${month} ${day} ${year} at ${time}`;
//   };

//   // Optimistic: updates the in-memory user immediately so the UI reflects
//   // the toggle without a round-trip. No localStorage write anymore — if
//   // the server call behind this fails silently somewhere, worst case is
//   // corrected on the next refreshUser()/mount.
//   const updateFavorites = (favourite_stores) => {
//     setUser((prev) => prev ? { ...prev, favourite_stores } : prev);
//   };

//   function getVisitorId() {
//     let visitorId = localStorage.getItem("visitor_id");

//     if (!visitorId) {
//         visitorId = crypto.randomUUID();
//         localStorage.setItem("visitor_id", visitorId);
//     }

//     return visitorId;
//   }

//   return (
//     <AuthContext.Provider value={{ user, token, login, logout, loading, formatDate, updateFavorites, getVisitorId, refreshUser, setUser }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);
exports.useAuth = useAuth;