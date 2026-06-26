import React, { createContext, useContext, useState } from 'react';

const RouteContext = createContext();

export function RouteProvider({ children }) {
  const [currentRoute, setCurrentRoute] = useState(null);
  const [history, setHistory] = useState(() => {
    try {
      const stored = localStorage.getItem('manivtha_history');
      return stored ? JSON.parse(stored) : [];
    } catch { return []; }
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const saveRoute = (routeData) => {
    const entry = { ...routeData, id: Date.now(), createdAt: new Date().toISOString() };
    const updated = [entry, ...history].slice(0, 50); // keep last 50
    setHistory(updated);
    localStorage.setItem('manivtha_history', JSON.stringify(updated));
    return entry;
  };

  const deleteRoute = (id) => {
    const updated = history.filter(r => r.id !== id);
    setHistory(updated);
    localStorage.setItem('manivtha_history', JSON.stringify(updated));
  };

  return (
    <RouteContext.Provider value={{ currentRoute, setCurrentRoute, history, saveRoute, deleteRoute, isGenerating, setIsGenerating }}>
      {children}
    </RouteContext.Provider>
  );
}

export const useRoute = () => useContext(RouteContext);
