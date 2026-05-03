import React, { createContext, useState, useEffect } from 'react';

export const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  const [myList, setMyList] = useState(() => {
    try {
      const savedList = localStorage.getItem('netflix_myList');
      if (savedList && savedList !== 'null' && savedList !== 'undefined') {
        const parsed = JSON.parse(savedList);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch (e) {
      console.error('Failed to parse myList from localStorage', e);
    }
    return [];
  });

  const [accountInfo, setAccountInfo] = useState(() => {
    try {
      const savedAccount = localStorage.getItem('netflix_accountInfo');
      if (savedAccount && savedAccount !== 'null' && savedAccount !== 'undefined') {
        const parsed = JSON.parse(savedAccount);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (e) {
      console.error('Failed to parse accountInfo from localStorage', e);
    }
    return {
      email: 'user@example.com',
      phone: '555-0198',
      plan: 'Premium',
      status: 'Active'
    };
  });

  useEffect(() => {
    localStorage.setItem('netflix_myList', JSON.stringify(myList));
  }, [myList]);

  useEffect(() => {
    localStorage.setItem('netflix_accountInfo', JSON.stringify(accountInfo));
  }, [accountInfo]);

  const addToList = (movie) => {
    setMyList((prev) => {
      if (prev.find((item) => item.id === movie.id)) return prev;
      return [...prev, movie];
    });
  };

  const removeFromList = (id) => {
    setMyList((prev) => prev.filter((item) => item.id !== id));
  };

  const updateAccount = (updates) => {
    setAccountInfo((prev) => ({ ...prev, ...updates }));
  };

  return (
    <GlobalContext.Provider value={{ myList, addToList, removeFromList, accountInfo, updateAccount }}>
      {children}
    </GlobalContext.Provider>
  );
};
