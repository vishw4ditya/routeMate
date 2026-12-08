import React, { createContext, useContext, useState } from 'react';
import { INITIAL_ACCOUNT_DATA } from '../data/mockData';

const AppStateContext = createContext(null);

export function AppStateProvider({ children }) {
  const [language, setLanguage] = useState('en');
  const [user, setUser] = useState(INITIAL_ACCOUNT_DATA.user);
  const [upcomingTrips, setUpcomingTrips] = useState(INITIAL_ACCOUNT_DATA.upcomingTrips);
  const [pastTrips] = useState(INITIAL_ACCOUNT_DATA.pastTrips);
  const [publishedRides, setPublishedRides] = useState(INITIAL_ACCOUNT_DATA.publishedRides);

  const addBooking = (booking) => {
    const refNumber = Math.floor(8900 + Math.random() * 900);
    setUpcomingTrips((prev) => [
      {
        id: `trip-${Date.now()}`,
        status: 'Upcoming',
        ref: `Ref #BR-${refNumber}`,
        ...booking,
      },
      ...prev,
    ]);
  };

  const addPublishedRide = (ride) => {
    setPublishedRides((prev) => [
      {
        id: `pub-${Date.now()}`,
        ...ride,
      },
      ...prev,
    ]);
  };

  const signInDemo = (name) => {
    if (name && name.trim()) {
      setUser((prev) => ({ ...prev, name: name.trim() }));
    }
  };

  return (
    <AppStateContext.Provider
      value={{
        language,
        setLanguage,
        user,
        upcomingTrips,
        pastTrips,
        publishedRides,
        addBooking,
        addPublishedRide,
        signInDemo,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return ctx;
}
