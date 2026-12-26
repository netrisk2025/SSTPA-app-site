import { useEffect, useState } from "react";
import { validateVocabularyDependencies } from "../components/vocabularyDependencies";

export interface VocabularyTerm {
  slug: string;
  term: string;
  category: string;
  definition: string;
  script: string;
  sourceLabel: string;
  sources: { label: string; url: string }[];
  audio: { src: string; durationSeconds: number; duration: string; voice: string };
  prerequisites: string[];
}

export type VocabularyState =
  | { status: "loading" | "error"; terms: VocabularyTerm[] }
  | { status: "ready"; terms: VocabularyTerm[] };

let request: Promise<VocabularyTerm[]> | null = null;

function load(): Promise<VocabularyTerm[]> {
  request ??= fetch("/audio/vocabulary.json")
    .then((response) => {
      if (!response.ok) throw new Error(`Terminology request failed with status ${response.status}.`);
      return response.json() as Promise<{ terms: VocabularyTerm[] }>;
    })
    .then(({ terms }) => {
      validateVocabularyDependencies(terms);
      return terms;
    })
    .catch((error: unknown) => {
      // A later visit can retry after a network failure.
      request = null;
      throw error;
    });
  return request;
}

/** Loads the terms once per visit, when a page or the search overlay first needs them. */
export function useVocabulary(enabled = true): VocabularyState {
  const [state, setState] = useState<VocabularyState>({ status: "loading", terms: [] });
  useEffect(() => {
    if (!enabled) return;
    let active = true;
    load().then(
      (terms) => active && setState({ status: "ready", terms }),
      () => active && setState({ status: "error", terms: [] }),
    );
    return () => {
      active = false;
    };
  }, [enabled]);
  return state;
}
