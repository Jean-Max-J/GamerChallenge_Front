export default function CardGame(){
    return(
       <div className="card lg:card-side bg-base-100 shadow-sm">
  <figure>
    <img
      src="https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp"
      alt="Image du jeux" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">Titre du jeux</h2>
    <p>Nom du défi</p>
    <div className="rating">
  <input type="radio" name="rating-4" className="mask mask-star-2 bg-rose-500" aria-label="1 star" />
  <input type="radio" name="rating-4" className="mask mask-star-2 bg-rose-500" aria-label="2 star" defaultChecked />
  <input type="radio" name="rating-4" className="mask mask-star-2 bg-rose-500" aria-label="3 star" />
  <input type="radio" name="rating-4" className="mask mask-star-2 bg-rose-500" aria-label="4 star" />
  <input type="radio" name="rating-4" className="mask mask-star-2 bg-rose-500" aria-label="5 star" />
</div>
    <div>
        <div className="avatar">
  <div className="ring-primary ring-offset-base-100 w-24 rounded-full ring-2 ring-offset-2">
    <img src="https://img.daisyui.com/images/profile/demo/spiderperson@192.webp" />
  </div>
</div>
</div>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Listen</button>
    </div>
  </div>
</div>
    )
}