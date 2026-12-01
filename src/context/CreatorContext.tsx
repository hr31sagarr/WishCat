"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { OCCASION_MAP } from "@/lib/cardTemplates";
import type {
  EffectPreset,
  EnvelopeStyle,
  Occasion,
  SealDesign,
  SoundVibe,
} from "@/types/card";

export type { Occasion };

export interface CreatorState {
  // Step 1: Details, Styling & Countdown
  receiverName: string;
  ageOrYears: number | "";
  occasion: Occasion;
  tone: string;
  senderName: string;
  themeColor: string;
  envelopeStyle: EnvelopeStyle;
  sealDesign: SealDesign;
  effectPreset: EffectPreset;
  deliveryNote: string;
  showInteractiveWidget: boolean;
  eventDate: string;
  countdownLock: boolean;
  soundVibe: SoundVibe;
  saveToCalendar: boolean;
  // Step 2: Message
  message: string;
  // Step 3: Photos & Captions
  photos: string[];
  photoCaptions: string[];
  // Step 4: Preview / Dispatch Result
  createdSharePath: string | null;
  isSubmitting: boolean;
  submitError: string | null;
}

export type DraftSnapshot = Pick<
  CreatorState,
  | "receiverName"
  | "ageOrYears"
  | "occasion"
  | "tone"
  | "senderName"
  | "themeColor"
  | "envelopeStyle"
  | "sealDesign"
  | "effectPreset"
  | "deliveryNote"
  | "showInteractiveWidget"
  | "eventDate"
  | "countdownLock"
  | "soundVibe"
  | "message"
>;

interface PrefillInput {
  receiverName?: string;
  occasion?: Occasion;
  ageOrYears?: number | "";
  eventDate?: string;
}

interface CreatorActions {
  setReceiverName: (v: string) => void;
  setAgeOrYears: (v: number | "") => void;
  setOccasion: (v: Occasion) => void;
  setTone: (v: string) => void;
  setSenderName: (v: string) => void;
  setThemeColor: (v: string) => void;
  setEnvelopeStyle: (v: EnvelopeStyle) => void;
  setSealDesign: (v: SealDesign) => void;
  setEffectPreset: (v: EffectPreset) => void;
  setDeliveryNote: (v: string) => void;
  setShowInteractiveWidget: (v: boolean) => void;
  setEventDate: (v: string) => void;
  setCountdownLock: (v: boolean) => void;
  setSoundVibe: (v: SoundVibe) => void;
  setSaveToCalendar: (v: boolean) => void;
  setMessage: (v: string) => void;
  addPhotos: (base64List: string[]) => void;
  removePhoto: (index: number) => void;
  movePhoto: (fromIndex: number, toIndex: number) => void;
  setPhotoCaption: (index: number, caption: string) => void;
  setCreatedSharePath: (path: string | null) => void;
  setIsSubmitting: (v: boolean) => void;
  setSubmitError: (v: string | null) => void;
  applyPrefill: (input: PrefillInput) => void;
  savedDraft: DraftSnapshot | null;
  restoreDraft: () => void;
  dismissDraft: () => void;
  reset: () => void;
}

const DRAFT_STORAGE_KEY = "wishcat_creator_draft_v3";
const DRAFT_EVENT = "wishcat-draft-change";

const defaultState: CreatorState = {
  receiverName: "",
  ageOrYears: "",
  occasion: "birthday",
  tone: "warm",
  senderName: "",
  themeColor: "#EB6F82",
  envelopeStyle: "blush-silk",
  sealDesign: "paw",
  effectPreset: "confetti",
  deliveryNote: "Sealed With Love",
  showInteractiveWidget: true,
  eventDate: "",
  countdownLock: false,
  soundVibe: "chimes",
  saveToCalendar: true,
  message: "",
  photos: [],
  photoCaptions: [],
  createdSharePath: null,
  isSubmitting: false,
  submitError: null,
};

function subscribeDraft(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(DRAFT_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(DRAFT_EVENT, onStoreChange);
  };
}

function getDraftStringSnapshot(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return sessionStorage.getItem(DRAFT_STORAGE_KEY);
  } catch {
    return null;
  }
}

const CreatorContext = createContext<(CreatorState & CreatorActions) | null>(
  null
);

export function CreatorProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CreatorState>(defaultState);
  const [draftDismissed, setDraftDismissed] = useState(false);

  const rawDraft = useSyncExternalStore(
    subscribeDraft,
    getDraftStringSnapshot,
    () => null
  );

  let parsedDraft: DraftSnapshot | null = null;
  if (
    !draftDismissed &&
    rawDraft &&
    !state.receiverName &&
    !state.message &&
    !state.createdSharePath
  ) {
    try {
      const candidate = JSON.parse(rawDraft) as Partial<DraftSnapshot>;
      if (candidate.receiverName || candidate.message) {
        parsedDraft = {
          receiverName: candidate.receiverName ?? "",
          ageOrYears: candidate.ageOrYears ?? "",
          occasion: candidate.occasion ?? "birthday",
          tone: candidate.tone ?? "warm",
          senderName: candidate.senderName ?? "",
          themeColor: candidate.themeColor ?? "#EB6F82",
          envelopeStyle: candidate.envelopeStyle ?? "blush-silk",
          sealDesign: candidate.sealDesign ?? "paw",
          effectPreset: candidate.effectPreset ?? "confetti",
          deliveryNote: candidate.deliveryNote ?? "Sealed With Love",
          showInteractiveWidget: candidate.showInteractiveWidget ?? true,
          eventDate: candidate.eventDate ?? "",
          countdownLock: candidate.countdownLock ?? false,
          soundVibe: candidate.soundVibe ?? "chimes",
          message: candidate.message ?? "",
        };
      }
    } catch {
      parsedDraft = null;
    }
  }

  const {
    receiverName,
    ageOrYears,
    occasion,
    tone,
    senderName,
    themeColor,
    envelopeStyle,
    sealDesign,
    effectPreset,
    deliveryNote,
    showInteractiveWidget,
    eventDate,
    countdownLock,
    soundVibe,
    message,
  } = state;

  useEffect(() => {
    if (!receiverName.trim() && !message.trim()) return;
    try {
      const payload: DraftSnapshot = {
        receiverName,
        ageOrYears,
        occasion,
        tone,
        senderName,
        themeColor,
        envelopeStyle,
        sealDesign,
        effectPreset,
        deliveryNote,
        showInteractiveWidget,
        eventDate,
        countdownLock,
        soundVibe,
        message,
      };
      sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(payload));
    } catch {}
  }, [
    receiverName,
    ageOrYears,
    occasion,
    tone,
    senderName,
    themeColor,
    envelopeStyle,
    sealDesign,
    effectPreset,
    deliveryNote,
    showInteractiveWidget,
    eventDate,
    countdownLock,
    soundVibe,
    message,
  ]);

  const setReceiverName = useCallback(
    (v: string) => setState((s) => ({ ...s, receiverName: v })),
    []
  );
  const setAgeOrYears = useCallback(
    (v: number | "") => setState((s) => ({ ...s, ageOrYears: v })),
    []
  );
  const setOccasion = useCallback((v: Occasion) => {
    const meta = OCCASION_MAP[v];
    setState((s) => ({
      ...s,
      occasion: v,
      effectPreset: meta.defaultEffect,
      sealDesign: meta.defaultSeal,
    }));
  }, []);
  const setTone = useCallback(
    (v: string) => setState((s) => ({ ...s, tone: v })),
    []
  );
  const setSenderName = useCallback(
    (v: string) => setState((s) => ({ ...s, senderName: v })),
    []
  );
  const setThemeColor = useCallback(
    (v: string) => setState((s) => ({ ...s, themeColor: v })),
    []
  );
  const setEnvelopeStyle = useCallback(
    (v: EnvelopeStyle) => setState((s) => ({ ...s, envelopeStyle: v })),
    []
  );
  const setSealDesign = useCallback(
    (v: SealDesign) => setState((s) => ({ ...s, sealDesign: v })),
    []
  );
  const setEffectPreset = useCallback(
    (v: EffectPreset) => setState((s) => ({ ...s, effectPreset: v })),
    []
  );
  const setDeliveryNote = useCallback(
    (v: string) => setState((s) => ({ ...s, deliveryNote: v })),
    []
  );
  const setShowInteractiveWidget = useCallback(
    (v: boolean) => setState((s) => ({ ...s, showInteractiveWidget: v })),
    []
  );
  const setEventDate = useCallback(
    (v: string) =>
      setState((s) => ({
        ...s,
        eventDate: v,
        countdownLock: v ? s.countdownLock : false,
      })),
    []
  );
  const setCountdownLock = useCallback(
    (v: boolean) => setState((s) => ({ ...s, countdownLock: v })),
    []
  );
  const setSoundVibe = useCallback(
    (v: SoundVibe) => setState((s) => ({ ...s, soundVibe: v })),
    []
  );
  const setSaveToCalendar = useCallback(
    (v: boolean) => setState((s) => ({ ...s, saveToCalendar: v })),
    []
  );
  const setMessage = useCallback(
    (v: string) => setState((s) => ({ ...s, message: v })),
    []
  );

  const addPhotos = useCallback((base64List: string[]) => {
    setState((s) => {
      const available = Math.max(0, 10 - s.photos.length);
      const nextChunk = base64List.slice(0, available);
      return {
        ...s,
        photos: [...s.photos, ...nextChunk],
        photoCaptions: [...s.photoCaptions, ...nextChunk.map(() => "")],
      };
    });
  }, []);

  const removePhoto = useCallback((index: number) => {
    setState((s) => ({
      ...s,
      photos: s.photos.filter((_, i) => i !== index),
      photoCaptions: s.photoCaptions.filter((_, i) => i !== index),
    }));
  }, []);

  const movePhoto = useCallback((fromIndex: number, toIndex: number) => {
    setState((s) => {
      if (
        toIndex < 0 ||
        toIndex >= s.photos.length ||
        fromIndex === toIndex
      ) {
        return s;
      }
      const nextPhotos = [...s.photos];
      const nextCaptions = [...s.photoCaptions];
      const [movedPhoto] = nextPhotos.splice(fromIndex, 1);
      const [movedCaption = ""] = nextCaptions.splice(fromIndex, 1);
      nextPhotos.splice(toIndex, 0, movedPhoto);
      nextCaptions.splice(toIndex, 0, movedCaption);
      return {
        ...s,
        photos: nextPhotos,
        photoCaptions: nextCaptions,
      };
    });
  }, []);

  const setPhotoCaption = useCallback((index: number, caption: string) => {
    setState((s) => {
      const nextCaptions = [...s.photoCaptions];
      nextCaptions[index] = caption;
      return { ...s, photoCaptions: nextCaptions };
    });
  }, []);

  const setCreatedSharePath = useCallback(
    (path: string | null) =>
      setState((s) => ({ ...s, createdSharePath: path })),
    []
  );
  const setIsSubmitting = useCallback(
    (v: boolean) => setState((s) => ({ ...s, isSubmitting: v })),
    []
  );
  const setSubmitError = useCallback(
    (v: string | null) => setState((s) => ({ ...s, submitError: v })),
    []
  );

  const applyPrefill = useCallback((input: PrefillInput) => {
    setState((s) => {
      const occ = input.occasion ?? s.occasion;
      const meta = OCCASION_MAP[occ] ?? OCCASION_MAP.birthday;
      return {
        ...s,
        receiverName: input.receiverName ?? s.receiverName,
        occasion: occ,
        effectPreset: meta.defaultEffect,
        sealDesign: meta.defaultSeal,
        ageOrYears: input.ageOrYears ?? s.ageOrYears,
        eventDate: input.eventDate ?? s.eventDate,
      };
    });
  }, []);

  const restoreDraft = useCallback(() => {
    if (!parsedDraft) return;
    setState((s) => ({ ...s, ...parsedDraft }));
    setDraftDismissed(true);
  }, [parsedDraft]);

  const dismissDraft = useCallback(() => {
    setDraftDismissed(true);
    try {
      sessionStorage.removeItem(DRAFT_STORAGE_KEY);
      window.dispatchEvent(new Event(DRAFT_EVENT));
    } catch {}
  }, []);

  const reset = useCallback(() => {
    setDraftDismissed(true);
    try {
      sessionStorage.removeItem(DRAFT_STORAGE_KEY);
      window.dispatchEvent(new Event(DRAFT_EVENT));
    } catch {}
    setState(defaultState);
  }, []);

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
        setEnvelopeStyle,
        setSealDesign,
        setEffectPreset,
        setDeliveryNote,
        setShowInteractiveWidget,
        setEventDate,
        setCountdownLock,
        setSoundVibe,
        setSaveToCalendar,
        setMessage,
        addPhotos,
        removePhoto,
        movePhoto,
        setPhotoCaption,
        setCreatedSharePath,
        setIsSubmitting,
        setSubmitError,
        applyPrefill,
        savedDraft: parsedDraft,
        restoreDraft,
        dismissDraft,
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
