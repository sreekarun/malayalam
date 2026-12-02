import { useCallback } from 'react';
import { speak, type SpeakHandlers } from '../lib/speech';
import { useToast } from '../state/Toast';

let warned = false;

/** Speak Malayalam text; the first time no voice is available, explain why in a toast. */
export function useSpeak() {
  const toast = useToast();
  return useCallback(
    (text: string, handlers?: SpeakHandlers): boolean => {
      if (speak(text, handlers)) return true;
      if (warned) return false;
      warned = true;
      toast('ഈ ഉപകരണത്തിൽ മലയാളം ശബ്ദം ഇല്ല. Read it aloud together! (Chrome on Android usually has a Malayalam voice.)', 5000);
      return false;
    },
    [toast],
  );
}
