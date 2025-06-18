import type { IFollowList } from '../../@types/follow';
import FollowItem from './FollowItem';

export default function FollowList({ list }: IFollowList) {
  return (
    <ul className="w-full h-full bg-[image:var(--bt-gradient)] p-5 flex flex-col justify-evenly gap-10">
      {list.map((follow) => (
        <FollowItem key={follow.id} id={follow.id} username={follow.username} />
      ))}
    </ul>
  );
}
