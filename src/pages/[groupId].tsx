import { useParams } from 'react-router';
import { getGroupById, getGroupMessages } from '../services/groups.service';
import { useQuery } from '@tanstack/react-query';
import QueryStatusDisplay from '../components/QueryStatusDisplay';
import FollowList from '../components/FollowList/FollowList';
import { useAuth } from '../contexts/AuthContext';
import { useChat } from '../contexts/chatContext';
import { useEffect, useMemo, useRef, useState } from 'react';
import Button from '../components/button';
import { toast } from 'react-toastify';

// ! TODO - Une belle refacto sera nécessaire par la suite parceque là j'ai abusé //

export default function GroupPage() {
  const { groupId } = useParams();
  const { user, isAuthenticated } = useAuth();
  const { chatState, sendGroupMessage } = useChat();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const groupIdNum = groupId ? Number(groupId) : null;

  const {
    data: group,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['group', groupIdNum],
    queryFn: () => getGroupById(groupIdNum ? groupIdNum : 0),
  });

  const {
    data: groupMessages,
    isLoading: messagesLoading,
    error: messagesError,
  } = useQuery({
    queryKey: ['groupMessages', groupIdNum],
    queryFn: () => getGroupMessages(groupIdNum ? groupIdNum : 0),
    enabled: !!groupIdNum,
  });

  //On garde en mémoire le resultat en mémoire tant que les dépendances dans les []
  // ne changent pas
  const messages = useMemo(() => {
    // On recuperer les messages du WS
    const liveMessages = chatState.messages[groupIdNum ? groupIdNum : 0] ?? [];
    //et on fusionne avec les messages stocker en BDD
    return [...(groupMessages ?? []), ...liveMessages];
  }, [groupMessages, chatState.messages, groupIdNum]);

  //On recupere les id de tout les utilisateurs en ligne il faut au moin qu'il ai posté un message pour eter consideré comme en ligne
  //à voir si on change ou non
  const onlineUsers = chatState.onlineUsers[groupIdNum ? groupIdNum : 0] ?? [];

  // on utilise la div vide stocké tout en bas de la boite de chat pour servir de point d'ancrage et scroll tout en bas a chaque nouveau message
  // pareil a voir si on garde
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!groupIdNum) return <div>Groupe non trouvé</div>;

  if (isLoading || messagesLoading || error || messagesError) {
    return (
      <QueryStatusDisplay isLoading={isLoading || messagesLoading} error={error || messagesError} />
    );
  }

  const handleSend = () => {
    if (input.trim() === '') {
      toast.warn('Il faut saisir un message');
      return;
    }
    sendGroupMessage(groupIdNum, input);
    setInput('');
  };

  return (
    <div className="flex flex-row justify-around">
      <section className="w-[60%]">
        <h2 className="font-heading text-xl pl-4 bg-[#1E0947] mt-4">Discussions:</h2>
        <div className="w-full  bg-[image:var(--tb-gradient)] p-10">
          <h2 className="text-xl underline underline-offset-5">{group && group.name}</h2>

          <div className="mb-1">
            <strong>Membres en ligne:</strong>
            <ul className="h-20 overflow-y-auto overflow-x-hidden p-2">
              {onlineUsers &&
              group &&
              group.members &&
              group.members.length > 0 &&
              onlineUsers.length > 0 ? (
                onlineUsers.map((userId) => (
                  <li key={userId}>
                    {(() => {
                      const member = group.members?.find((member) => member.id === userId);
                      return member ? `${member.username}` : `Utilisateur inconnu (#${userId})`;
                    })()}{' '}
                    (en ligne)
                  </li>
                ))
              ) : (
                <li>Aucun membre en ligne</li>
              )}
            </ul>
          </div>

          <div className="max-h-120 w-full overflow-auto border border-[#3bf60d] p-2 mb-2">
            {messages.length === 0 ? (
              <p>Aucun message pour le moment</p>
            ) : (
              <ul>
                {messages.map(({ sender, content, created_at }, i) => (
                  <li key={i} className="mb-2 flex flex-row gap-2">
                    <aside>
                      <img
                        src={
                          user
                            ? user.avatar
                            : 'https://cdn-icons-png.flaticon.com/512/149/149071.png'
                        }
                        className="w-8 h-8 rounded-full border-2 border-accent"
                      />{' '}
                    </aside>
                    <main className="w-full">
                      <div className="flex flex-row w-full justify-between">
                        <strong>{sender ? sender.username : 'Anonyme'}</strong>
                        <small className="text-accent">
                          {/* On a rien vu, mon utils formatDate est utile ! */}
                          {new Date(created_at).toLocaleString()}
                        </small>
                      </div>
                      <p>{content}</p>
                    </main>
                  </li>
                ))}
              </ul>
            )}

            <div ref={messagesEndRef} />
          </div>

          {user && isAuthenticated ? (
            <div className="flex flex-row justify-between">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Écrire un message..."
                className="flex-3/4 bg-[image:var(--lr-gradient)] rounded-bl rounded-tl px-2"
              />
              <Button className="rounded-tl-none rounded-bl-none" onClick={handleSend}>
                Envoyer
              </Button>
            </div>
          ) : (
            <span>Veuillez vous inscrire et rejoindre le groupe pour demarrer la conversation</span>
          )}
        </div>
      </section>
      <section className="w-[30%]">
        <h2 className="font-heading text-gray-50 text-xl pl-4 bg-[#1E0947] mt-4">Membres:</h2>
        {group && group.members ? (
          <FollowList list={group.members} />
        ) : (
          <span>Aucun membre pour le moment</span>
        )}
      </section>
    </div>
  );
}
