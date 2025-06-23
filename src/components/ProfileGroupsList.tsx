import type { Groups, ProfileGroupsListProps } from '../@types/groups';
import { useGroupMembership } from '../hooks/useGroupMembership';
import Button from './button';

export default function ProfileGroupsList({ groups }: ProfileGroupsListProps) {
  const { isMember, toggleMembership } = useGroupMembership();

  return groups.length > 0 ? (
    <ul className="w-full h-full bg-[image:var(--bt-gradient)] p-5 flex flex-col justify-evenly gap-3">
      {groups.map((group: Groups) => (
        <li key={group.id ?? group.name} className="flex items-center gap-2 justify-between">
          <span>{group.name}</span>
          {group.id !== undefined ? (
            <Button onClick={() => toggleMembership(group.id!)}>
              {isMember(group.id!) ? 'Quitter' : 'Rejoindre'}
            </Button>
          ) : null}
        </li>
      ))}
    </ul>
  ) : (
    <span>Aucun groupes</span>
  );
}
