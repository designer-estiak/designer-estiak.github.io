import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { PortfolioData } from '../types/portfolio';
import { DEFAULT_PORTFOLIO_DATA, loadPublishedPortfolioData } from '../services/portfolioService';

interface PortfolioContextValue {
  data: PortfolioData;
  loading: boolean;
  isDraftPreview: boolean;
  refreshPublished: () => Promise<void>;
  applyLocalPreview: (nextData: PortfolioData, isDraft?: boolean) => void;
  resetToPublished: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<PortfolioData>(DEFAULT_PORTFOLIO_DATA);
  const [loading, setLoading] = useState(true);
  const [isDraftPreview, setIsDraftPreview] = useState(false);

  const refreshPublished = useCallback(async () => {
    setLoading(true);
    try {
      const published = await loadPublishedPortfolioData();
      setData(published);
      setIsDraftPreview(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshPublished();
  }, [refreshPublished]);

  const applyLocalPreview = useCallback((nextData: PortfolioData, isDraft = true) => {
    setData(nextData);
    setIsDraftPreview(isDraft);
  }, []);

  const resetToPublished = useCallback(async () => {
    await refreshPublished();
  }, [refreshPublished]);

  return (
    <PortfolioContext.Provider
      value={{
        data,
        loading,
        isDraftPreview,
        refreshPublished,
        applyLocalPreview,
        resetToPublished,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider');
  }
  return ctx;
}
