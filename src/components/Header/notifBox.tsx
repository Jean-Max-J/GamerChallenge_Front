import type { INotification } from '../../@types/user';
import { useAuth } from '../../contexts/AuthContext';
import { useState, useEffect } from 'react';
import { NavLink } from 'react-router';

// ! TODO - Mettre en palce le "isRead" pour peut être changer leurs couleurs / background quand c'est le cas
// ! TODO - Mettre en placela suppresion des notif

export default function NotifBox() {
  const [isOpen, setIsOpen] = useState(false);
  const { notifications, refetchNotifications } = useAuth();

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    refetchNotifications();
  }, [refetchNotifications, notifications]);

  return (
    <div className="w-full lg:w-1/3 max-md:mx-auto max-xl:mr-5 text-center">
      <label htmlFor="notifications">
        <button
          className="sm:px-4 hover:scale-110 hover:text-[#3bf60d] rounded active:scale-95 text-[white] text-shadow-[0_0_15px_#3bf60d] drop-shadow-[0_0_15px_#3bf60d] text-center animate-glow flex flex-row "
          type="button"
          name="notifications"
          id="notifications"
          onClick={handleToggle}
        >
          Notifications
          <span className="text-xs rounded-full flex place-self-start justify-self-end">
            {notifications && notifications.length > 0 ? notifications.length : ''}
          </span>
        </button>
      </label>
      {isOpen && (
        <div className="absolute top-10 left-0 right-0 border border-size-2 border-accent rounded-md mt-1 shadow-lg max-h-60 overflow-auto z-50 w-50 bg-secondary">
          {notifications && notifications.length > 0 ? (
            <div className="p-2">
              <ul>
                {notifications.map((notification: INotification) => (
                  <li
                    key={notification.id}
                    className="py-1 px-2 hover:bg-gray-100 cursor-pointer border-b border-[#3bf60d] border-size-2 !bg-secondary"
                  >
                    <NavLink
                      className="z-1 select-none"
                      to={`/profile/${notification.followed.username}`}
                    >
                      {notification.content}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="p-2">
              <p className="text-center">Aucune notification</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
