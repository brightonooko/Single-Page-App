import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

function getSaved(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => getSaved('bw_darkMode', false));
  const [selectedServices, setSelectedServices] = useState(() =>
    getSaved('bw_selectedServices', [])
  );
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [messages, setMessages] = useState(() => getSaved('bw_messages', []));

  useEffect(() => {
    document.body.classList.toggle('dark', darkMode);
    localStorage.setItem('bw_darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('bw_selectedServices', JSON.stringify(selectedServices));
  }, [selectedServices]);

  useEffect(() => {
    localStorage.setItem('bw_messages', JSON.stringify(messages));
  }, [messages]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const toggleService = (service) => {
    const exists = selectedServices.some((item) => item.id === service.id);
    if (exists) {
      setSelectedServices(selectedServices.filter((item) => item.id !== service.id));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const removeService = (id) => {
    setSelectedServices(selectedServices.filter((item) => item.id !== id));
  };

  const clearServices = () => setSelectedServices([]);

  const isSelected = (id) => selectedServices.some((item) => item.id === id);

  const addMessage = (newMessage) => {
    setMessages([newMessage, ...messages]);
  };

  const clearMessages = () => setMessages([]);

  const totalCost = selectedServices.reduce((sum, item) => sum + item.price, 0);

  return (
    <AppContext.Provider
      value={{
        darkMode,
        toggleDarkMode,
        selectedServices,
        toggleService,
        removeService,
        clearServices,
        isSelected,
        totalCost,
        selectedCategory,
        setSelectedCategory,
        messages,
        addMessage,
        clearMessages,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
