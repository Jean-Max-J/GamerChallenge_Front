import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { useAuth } from './AuthContext';
import { toast } from 'react-toastify';

type WebSocketContextType = {
  ws: WebSocket | null;
  ready: boolean;
  sendMessage: (data: sendMessageProps) => void;
};

const WebSocketContext = createContext<WebSocketContextType | undefined>(undefined);

export function useWebSocket() {
  const context = useContext(WebSocketContext);
  if (context === undefined) {
    throw new Error('useWebSocket doit être utilisé dans un WebSocketProvider');
  }
  return context;
}

export function WebSocketProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [wsInstance, setWsInstance] = useState<WebSocket | null>(null);
  const [ready, setReady] = useState(false);
  const retryTimeout = useRef<number | null>(null);

  useEffect(() => {
    if (!user) {
      if (wsInstance) wsInstance.close();
      setWsInstance(null);
      setReady(false);
      return;
    }

    const connect = () => {
      const ws = new WebSocket(`ws://localhost:3000/?user_id=${user.id}`);

      ws.onopen = () => {
        setReady(true);
      };

      // Lorsque le serveur envoie un message
      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        toast.info(`notification: ${data.content}`, { autoClose: 5000 });
      };

      ws.onclose = () => {
        setReady(false);
        setWsInstance(null);
        // On relance la connexion
        retryTimeout.current = setTimeout(connect, 3000);
      };

      ws.onerror = (err) => {
        console.error('WebSocket erreur', err);
      };

      setWsInstance(ws);
    };

    connect();

    return () => {
      if (retryTimeout.current) clearTimeout(retryTimeout.current);
      if (wsInstance) wsInstance.close();
    };
  }, [user]);

  const sendMessage = (data: sendMessageProps) => {
    if (ready && wsInstance && wsInstance.readyState === WebSocket.OPEN) {
      wsInstance.send(JSON.stringify(data));
    } else {
      console.warn('WebSocket non prêt, message non envoyé', data);
    }
  };

  return (
    <WebSocketContext.Provider value={{ ws: wsInstance, ready, sendMessage }}>
      {children}
    </WebSocketContext.Provider>
  );
}

interface sendMessageProps {
  type: string;
  challengeId: number;
}