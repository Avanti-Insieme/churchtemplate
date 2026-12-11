import React, { createContext, useContext, useState, ReactNode } from 'react';

interface CampusContextType {
  /** Slug of the selected campus; empty until the visitor picks one. */
  campus: string;
  setCampus: (campus: string) => void;
}

const CampusContext = createContext<CampusContextType | undefined>(undefined);

export function CampusProvider({ children }: { children: ReactNode }) {
  const [campus, setCampus] = useState('');

  return (
    <CampusContext.Provider value={{ campus, setCampus }}>
      {children}
    </CampusContext.Provider>
  );
}

export function useCampus(): CampusContextType {
  const context = useContext(CampusContext);

  if (context === undefined) {
    throw new Error('useCampus must be used within a CampusProvider');
  }

  return context;
}
