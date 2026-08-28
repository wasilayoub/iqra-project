import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { OrgSettings, ImpactStat } from '../types';
import { getOrgSettings, getImpactStats } from '../services/api';

interface OrgContextType {
  settings: OrgSettings | null;
  impactStats: ImpactStat[];
  loading: boolean;
  refreshSettings: () => Promise<void>;
  refreshStats: () => Promise<void>;
}

const OrgContext = createContext<OrgContextType | undefined>(undefined);

export const OrgProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<OrgSettings | null>(null);
  const [impactStats, setImpactStats] = useState<ImpactStat[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchSettings = useCallback(async () => {
    try {
      const data = await getOrgSettings();
      setSettings(data);
    } catch (err) {
      console.error('Failed to fetch org settings:', err);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const stats = await getImpactStats();
      setImpactStats(stats);
    } catch (err) {
      console.error('Failed to fetch impact stats:', err);
    }
  }, []);

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      await Promise.all([fetchSettings(), fetchStats()]);
      setLoading(false);
    };
    init();
  }, [fetchSettings, fetchStats]);

  return (
    <OrgContext.Provider
      value={{
        settings,
        impactStats,
        loading,
        refreshSettings: fetchSettings,
        refreshStats: fetchStats
      }}
    >
      {children}
    </OrgContext.Provider>
  );
};

export const useOrg = () => {
  const context = useContext(OrgContext);
  if (!context) {
    throw new Error('useOrg must be used within an OrgProvider');
  }
  return context;
};
