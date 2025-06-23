import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useAuth } from './AuthContext';
import { toast } from 'react-toastify';

// ! TODO - Chercher pourquoi sur la deuxieme fenetre quand on "discute" tout les messages sont en double (avant de faire un f5 uniquement)
// ! Et pourquoi l'avatar et constamment celui de l'utilisateur et pas celui de l'envoyeur

type Message = {
  sender: { id: number; username: string };
  content: string;
  created_at: string;
};

type ChatState = {
  messages: Record<number, Message[]>;
  onlineUsers: Record<number, number[]>;
};

type ChatContextType = {
  chatState: ChatState;
  sendGroupMessage: (group_id: number, content: string) => void;
};

const ChatContext = createContext<ChatContextType | null>(null);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [chatState, setChatState] = useState<ChatState>({
    messages: {},
    onlineUsers: {},
  });

  const [ws, setWs] = useState<WebSocket | null>(null);
  const [ready, setReady] = useState(false);
  const retryTimeout = useRef<number | null>(null);

  // Initialise WebSocket quand l'user est co
  useEffect(() => {
    if (!user) return;

    const connect = () => {
      //obligé de déclarer une routes differentes pour eviter les soucis avec les notifications
      const socket = new WebSocket(`ws://localhost:3000/ws/chat?user_id=${user.id}`);

      socket.onopen = () => {
        setReady(true);
        setWs(socket);
      };

      socket.onmessage = (event) => {
        const data = JSON.parse(event.data);

        //si les deta son de type message on les met en state locale (pour un affichage en temp réel sans spam refetch)
        if (data.type === 'message') {
          setChatState((prev) => {
            const groupMsgs = prev.messages[data.group_id] ?? [];
            const newMsgs = [
              ...groupMsgs,
              {
                sender: data.sender,
                content: data.content,
                created_at: data.created_at,
              },
            ];

            const updatedOnlineUsers = {
              ...prev.onlineUsers,
              [data.group_id]: data.onlineUsers,
            };

            return {
              messages: { ...prev.messages, [data.group_id]: newMsgs },
              onlineUsers: updatedOnlineUsers,
            };
          });
        }

        if (data.type === 'error') {
          toast.error(`Erreur : ${data.message}`);
        }
      };

      socket.onclose = () => {
        setReady(false);
        setWs(null);
        retryTimeout.current = window.setTimeout(connect, 3000);
      };

      socket.onerror = (err) => {
        console.error('WebSocket chat error', err);
      };
    };

    connect();

    return () => {
      if (retryTimeout.current) clearTimeout(retryTimeout.current);
      if (ws) ws.close();
    };
    //Je deteste disable ça, mais c'est parceque si on met WS on est bloquer dans une boucle infinie
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const sendGroupMessage = (group_id: number, content: string) => {
    if (ready && ws && ws.readyState === WebSocket.OPEN) {
      ws.send(
        JSON.stringify({
          type: 'message',
          group_id,
          content,
        }),
      );
    } else {
      console.warn('WebSocket non prêt, message non envoyé');
    }
  };

  return (
    <ChatContext.Provider value={{ chatState, sendGroupMessage }}>{children}</ChatContext.Provider>
  );
}

//A deplacer dans un hook custom
export function useChat() {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat doit être utilisé dans un ChatProvider');
  return context;
}
