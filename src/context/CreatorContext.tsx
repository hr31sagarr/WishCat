"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

export type Occasion = "birthday" | "anniversary" | "love" | "general";

export interface CreatorState {
  // Step 1: Details
  receiverName: string;
  ageOrYears: number | "";
  occasion: Occasion;
  tone: string;
  senderName: string;
  themeColor: string;
  // Step 2: Message
  message: string;
  // Step 3: Photos
  photos: string[]; // base64 data URLs
  // Step 4: Preview / Result
  createdSharePath: string | null;
  isSubmitting: boolean;
  submitError: string | null;
}

interface CreatorActions {
  setReceiverName: (v: string) => void;
  setAgeOrYears: (v: number | "") => void;
  setOccasion: (v: Occasion) => void;
  setTone: (v: string) => void;
  setSenderName: (v: string) => void;
  setThemeColor: (v: string) => void;
  setMessage: (v: string) => void;
  addPhotos: (base64List: string[]) => void;
  removePhoto: (index: number) => void;
  setCreatedSharePath: (path: string | null) => void;
  setIsSubmitting: (v: boolean) => void;
  setSubmitError: (v: string | null) => void;
  reset: () => void;
}

const defaultState: CreatorState = {
  receiverName: "",
  ageOrYears: "",
  occasion: "birthday",
  tone: "warm",
  senderName: "",
  themeColor: "#f97316",
  message: "",
  photos: [],
  createdSharePath: null,
  isSubmitting: false,
  submitError: null,
};

const CreatorContext = createContext<CreatorState & CreatorActions | null>(null);

export function CreatorProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CreatorState>(defaultState);

  const setReceiverName = useCallback((v: string) =>
    setState((s) => ({ ...s, receiverName: v })), []);
  const setAgeOrYears = useCallback((v: number | "") =>
    setState((s) => ({ ...s, ageOrYears: v })), []);
  const setOccasion = useCallback((v: Occasion) =>
    setState((s) => ({ ...s, occasion: v })), []);
  const setTone = useCallback((v: string) =>
    setState((s) => ({ ...s, tone: v })), []);
  const setSenderName = useCallback((v: string) =>
    setState((s) => ({ ...s, senderName: v })), []);
  const setThemeColor = useCallback((v: string) =>
    setState((s) => ({ ...s, themeColor: v })), []);
  const setMessage = useCallback((v: string) =>
    setState((s) => ({ ...s, message: v })), []);
  const addPhotos = useCallback((base64List: string[]) =>
    setState((s) => ({ ...s, photos: [...s.photos, ...base64List] })), []);
  const removePhoto = useCallback((index: number) =>
    setState((s) => ({ ...s, photos: s.photos.filter((_, i) => i !== index) })), []);
  const setCreatedSharePath = useCallback((path: string | null) =>
    setState((s) => ({ ...s, createdSharePath: path })), []);
  const setIsSubmitting = useCallback((v: boolean) =>
    setState((s) => ({ ...s, isSubmitting: v })), []);
  const setSubmitError = useCallback((v: string | null) =>
    setState((s) => ({ ...s, submitError: v })), []);
  const reset = useCallback(() => setState(defaultState), []);

  return (
    <CreatorContext.Provider
      value={{
        ...state,
        setReceiverName,
        setAgeOrYears,
        setOccasion,
        setTone,
        setSenderName,
        setThemeColor,
        setMessage,
        addPhotos,
        removePhoto,
        setCreatedSharePath,
        setIsSubmitting,
        setSubmitError,
        reset,
      }}
    >
      {children}
    </CreatorContext.Provider>
  );
}

export function useCreator() {
  const ctx = useContext(CreatorContext);
  if (!ctx) throw new Error("useCreator must be used within CreatorProvider");
  return ctx;
}
