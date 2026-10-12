"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { CatId, FrameId, Occasion, Relation, Tone } from "@/types/card";
import { getWishSuggestions } from "@/lib/templates";

interface CreatorState {
  step: number;
  occasion: Occasion;
  receiverName: string;
  ageOrYears: number | null;
  birthdayDate: string | null;
  relation: Relation;
  tone: Tone;
  message: string;
  catId: CatId;
  frameId: FrameId;
  photoBase64: string | null;
  photoBase64List: string[];
  wishSuggestions: string[];
  isSubmitting: boolean;
  createdCardId: string | null;
  errorMessage: string | null;
}

interface CreatorContextType extends CreatorState {
  setStep: (step: number) => void;
  nextStep: () => boolean;
  prevStep: () => void;
  updateField: <K extends keyof CreatorState>(field: K, value: CreatorState[K]) => void;
  addPhotos: (newPhotos: string[]) => void;
  removePhoto: (index: number) => void;
  refreshSuggestions: () => void;
  publishCard: () => Promise<string | null>;
  resetForm: () => void;
}

const CreatorContext = createContext<CreatorContextType | undefined>(undefined);

const DRAFT_STORAGE_KEY = "wishcat_creator_draft";

export function CreatorProvider({
  children,
  initialOccasion = "birthday",
}: {
  children: React.ReactNode;
  initialOccasion?: Occasion;
}) {
  const [step, setStep] = useState(1);
  const [occasion, setOccasion] = useState<Occasion>(initialOccasion);
  const [receiverName, setReceiverName] = useState("");
  const [ageOrYears, setAgeOrYears] = useState<number | null>(null);
  const [birthdayDate, setBirthdayDate] = useState<string | null>(null);
  const [relation, setRelation] = useState<Relation>("friend");
  const [tone, setTone] = useState<Tone>("funny");
  const [message, setMessage] = useState("");
  const [catId, setCatId] = useState<CatId>("party");
  const [frameId, setFrameId] = useState<FrameId>("polaroid");
  const [photoBase64, setPhotoBase64] = useState<string | null>(null);
  const [photoBase64List, setPhotoBase64List] = useState<string[]>([]);
  const [wishSuggestions, setWishSuggestions] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdCardId, setCreatedCardId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Initialize wish suggestions
  const refreshSuggestions = useCallback(() => {
    const suggestions = getWishSuggestions({
      occasion,
      tone,
      name: receiverName,
      age_or_years: ageOrYears,
      relation,
      count: 5,
    });
    setWishSuggestions(suggestions);
    if (!message || wishSuggestions.includes(message)) {
      setMessage(suggestions[0] || "");
    }
  }, [occasion, tone, receiverName, ageOrYears, relation, message, wishSuggestions]);

  // Sync occasion if prop changes
  useEffect(() => {
    setOccasion(initialOccasion);
  }, [initialOccasion]);

  // Regenerate suggestions when key fields change
  useEffect(() => {
    const suggestions = getWishSuggestions({
      occasion,
      tone,
      name: receiverName,
      age_or_years: ageOrYears,
      relation,
      count: 5,
    });
    setWishSuggestions(suggestions);
    if (!message) {
      setMessage(suggestions[0] || "");
    }
  }, [occasion, tone, receiverName, ageOrYears, relation]);

  // Load draft from session storage on mount
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.receiverName) setReceiverName(parsed.receiverName);
        if (parsed.ageOrYears) setAgeOrYears(parsed.ageOrYears);
        if (parsed.birthdayDate) setBirthdayDate(parsed.birthdayDate);
        if (parsed.relation) setRelation(parsed.relation);
        if (parsed.tone) setTone(parsed.tone);
        if (parsed.message) setMessage(parsed.message);
        if (parsed.catId) setCatId(parsed.catId);
        if (parsed.frameId) setFrameId(parsed.frameId);
        if (parsed.photoBase64List && Array.isArray(parsed.photoBase64List)) {
          setPhotoBase64List(parsed.photoBase64List);
          setPhotoBase64(parsed.photoBase64List[0] || null);
        } else if (parsed.photoBase64) {
          setPhotoBase64(parsed.photoBase64);
          setPhotoBase64List([parsed.photoBase64]);
        }
      }
    } catch {
      // Ignore storage read error
    }
  }, []);

  // Persist draft to session storage
  useEffect(() => {
    try {
      sessionStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({
          receiverName,
          ageOrYears,
          birthdayDate,
          relation,
          tone,
          message,
          catId,
          frameId,
          photoBase64List,
        })
      );
    } catch {
      // Ignore storage quota error
    }
  }, [receiverName, ageOrYears, birthdayDate, relation, tone, message, catId, frameId, photoBase64List]);

  const updateField = <K extends keyof CreatorState>(field: K, value: CreatorState[K]) => {
    switch (field) {
      case "occasion":
        setOccasion(value as Occasion);
        break;
      case "receiverName":
        setReceiverName(value as string);
        break;
      case "ageOrYears":
        setAgeOrYears(value as number | null);
        break;
      case "birthdayDate":
        setBirthdayDate(value as string | null);
        break;
      case "relation":
        setRelation(value as Relation);
        break;
      case "tone":
        setTone(value as Tone);
        break;
      case "message":
        setMessage(value as string);
        break;
      case "catId":
        setCatId(value as CatId);
        break;
      case "frameId":
        setFrameId(value as FrameId);
        break;
      case "photoBase64":
        setPhotoBase64(value as string | null);
        break;
      case "photoBase64List":
        setPhotoBase64List(value as string[]);
        break;
      default:
        break;
    }
  };

  const addPhotos = (newPhotos: string[]) => {
    setPhotoBase64List((prev) => {
      const combined = [...prev, ...newPhotos].slice(0, 5); // Max 5 photos
      setPhotoBase64(combined[0] || null);
      return combined;
    });
  };

  const removePhoto = (index: number) => {
    setPhotoBase64List((prev) => {
      const updated = prev.filter((_, i) => i !== index);
      setPhotoBase64(updated[0] || null);
      return updated;
    });
  };

  const nextStep = (): boolean => {
    setErrorMessage(null);
    if (step === 1) {
      if (!receiverName.trim()) {
        setErrorMessage("Please enter the receiver's name.");
        return false;
      }
    }
    if (step === 2) {
      if (!message.trim() || message.trim().length < 5) {
        setErrorMessage("Please select or write a message (at least 5 characters).");
        return false;
      }
    }
    setStep((prev) => Math.min(prev + 1, 4));
    return true;
  };

  const prevStep = () => {
    setErrorMessage(null);
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const publishCard = async (): Promise<string | null> => {
    try {
      setIsSubmitting(true);
      setErrorMessage(null);

      const payload = {
        occasion,
        receiver_name: receiverName.trim(),
        relation,
        age_or_years: ageOrYears ? Number(ageOrYears) : null,
        birthday_date: birthdayDate || null,
        message: message.trim(),
        tone,
        cat_id: catId,
        frame_id: frameId,
        photo_base64: photoBase64List[0] || null,
        photo_base64_list: photoBase64List,
      };

      const res = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to create card.");
      }

      setCreatedCardId(data.card.id);
      try {
        sessionStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {}
      return data.card.id;
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong creating your card.";
      setErrorMessage(msg);
      return null;
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setStep(1);
    setReceiverName("");
    setAgeOrYears(null);
    setBirthdayDate(null);
    setMessage("");
    setPhotoBase64(null);
    setPhotoBase64List([]);
    setCreatedCardId(null);
    setErrorMessage(null);
    try {
      sessionStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {}
  };

  return (
    <CreatorContext.Provider
      value={{
        step,
        occasion,
        receiverName,
        ageOrYears,
        birthdayDate,
        relation,
        tone,
        message,
        catId,
        frameId,
        photoBase64,
        photoBase64List,
        wishSuggestions,
        isSubmitting,
        createdCardId,
        errorMessage,
        setStep,
        nextStep,
        prevStep,
        updateField,
        addPhotos,
        removePhoto,
        refreshSuggestions,
        publishCard,
        resetForm,
      }}
    >
      {children}
    </CreatorContext.Provider>
  );
}

export function useCreator() {
  const ctx = useContext(CreatorContext);
  if (!ctx) throw new Error("useCreator must be used within a CreatorProvider");
  return ctx;
}
