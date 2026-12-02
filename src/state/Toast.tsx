import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';

type ShowToast = (message: string, ms?: number) => void;

const Ctx = createContext<ShowToast>(() => {});

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState('');
  const [visible, setVisible] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const show = useCallback<ShowToast>((msg, ms = 2500) => {
    setMessage(msg);
    setVisible(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setVisible(false), ms);
  }, []);

  return (
    <Ctx.Provider value={show}>
      {children}
      <div className={`toast ${visible ? 'show' : ''}`} role="status">
        {message}
      </div>
    </Ctx.Provider>
  );
}

export const useToast = (): ShowToast => useContext(Ctx);
