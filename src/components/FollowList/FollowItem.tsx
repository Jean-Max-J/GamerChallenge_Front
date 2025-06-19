import { NavLink } from 'react-router'; // attention ici, c'est pas 'react-router'
import { useFollow } from '../../hooks/useFollow';
import Button from '../button';

export default function FollowItem({ id, username }: { id: number; username: string }) {
  const { isFollowing, toggleFollow } = useFollow(id);

  return (
    <li className="flex flex-col lg:flex-row justify-between items-center lg:items-baseline">
      <NavLink to={`/profile/${username}`}>{username}</NavLink>
      <Button className="mt-5 ml-2" onClick={toggleFollow}>
        {isFollowing ? 'Ne plus suivre' : 'Suivre'}
      </Button>
    </li>
  );
}
