import React, { createContext, useContext, useState } from 'react';

export interface TrayItem {
  slug: string;
  name: string;
  categoryLabel: string;
  image: string;
  quantityNote: string;
}

interface EnquiryTrayContextValue {
  items: TrayItem[];
  isTrayOpen: boolean;
  openTray: () => void;
  closeTray: () => void;
  addItem: (item: Omit<TrayItem, 'quantityNote'>) => void;
  removeItem: (slug: string) => void;
  updateNote: (slug: string, quantityNote: string) => void;
  clearTray: () => void;
  hasItem: (slug: string) => boolean;
  quickEnquiryTarget: { name: string; type: 'product' | 'service' | 'industry' } | null;
  openQuickEnquiry: (name: string, type?: 'product' | 'service' | 'industry') => void;
  closeQuickEnquiry: () => void;
}

const EnquiryTrayContext = createContext<EnquiryTrayContextValue | null>(null);

export const EnquiryTrayProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<TrayItem[]>([]);
  const [isTrayOpen, setIsTrayOpen] = useState(false);
  const [quickEnquiryTarget, setQuickEnquiryTarget] =
    useState<EnquiryTrayContextValue['quickEnquiryTarget']>(null);

  const addItem = (item: Omit<TrayItem, 'quantityNote'>) => {
    setItems((prev) => {
      if (prev.some((p) => p.slug === item.slug)) return prev;
      return [...prev, { ...item, quantityNote: '' }];
    });
    setIsTrayOpen(true);
  };

  const removeItem = (slug: string) => {
    setItems((prev) => prev.filter((p) => p.slug !== slug));
  };

  const updateNote = (slug: string, quantityNote: string) => {
    setItems((prev) => prev.map((p) => (p.slug === slug ? { ...p, quantityNote } : p)));
  };

  const clearTray = () => setItems([]);
  const hasItem = (slug: string) => items.some((p) => p.slug === slug);

  return (
    <EnquiryTrayContext.Provider
      value={{
        items,
        isTrayOpen,
        openTray: () => setIsTrayOpen(true),
        closeTray: () => setIsTrayOpen(false),
        addItem,
        removeItem,
        updateNote,
        clearTray,
        hasItem,
        quickEnquiryTarget,
        openQuickEnquiry: (name, type = 'product') => setQuickEnquiryTarget({ name, type }),
        closeQuickEnquiry: () => setQuickEnquiryTarget(null),
      }}
    >
      {children}
    </EnquiryTrayContext.Provider>
  );
};

export const useEnquiryTray = () => {
  const ctx = useContext(EnquiryTrayContext);
  if (!ctx) throw new Error('useEnquiryTray must be used within EnquiryTrayProvider');
  return ctx;
};
