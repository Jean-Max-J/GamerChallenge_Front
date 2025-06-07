import { NavLink } from 'react-router';

export default function CardGame({ image, title, slug }: CardGameProps) {
  console.log(slug);
  return (
    <NavLink to={`jeux/${slug}`}>
      <div className="card lg:card-side rounded-none shadow-none max-h-64 border-b-2 border-b-gray-50 pb-1">
        <figure className="w-15 h-15">
          <img src={image} alt="Image du jeux" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{title}</h2>
        </div>
      </div>
    </NavLink>
  );
}

interface CardGameProps {
  title: string;
  image: string;
  slug: string;
}
