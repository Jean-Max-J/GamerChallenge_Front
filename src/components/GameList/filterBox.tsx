import type { GameFiltersProps } from '../../@types/gameFilter';

export default function FilterBox({
  genres,
  platforms,
  selectedGenres,
  selectedPlatforms,
  onToggleGenre,
  onTogglePlatform,
}: GameFiltersProps) {
  console.log(selectedGenres);
  return (
    <div className="flex flew-row flex-nowrap w-full justify-center p-2 gap-10 h-full">
      <div className="flex flex-col overflow-y-scroll px-5">
        <h2 className="mb-2 font-semibold text-lg">Genres</h2>
        {genres?.map((genre) => (
          <label key={genre.id} className="mr-4 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={selectedGenres.includes(genre.name)}
              onChange={() => onToggleGenre(genre.name)}
              className="mr-1"
            />
            {genre.name}
          </label>
        ))}
      </div>

      <div className="flex flex-col overflow-y-scroll px-5">
        <h2 className="mb-2 font-semibold text-lg">Platforms</h2>
        {platforms?.map((platform) => (
          <label key={platform.id} className="mr-4 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={selectedPlatforms.includes(platform.name)}
              onChange={() => onTogglePlatform(platform.name)}
              className="mr-1"
            />
            {platform.name}
          </label>
        ))}
      </div>
    </div>
  );
}
