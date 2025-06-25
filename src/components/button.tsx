type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;


//... props, ça permet de pasés tout ce qui est type, onSubmit etc ... sans avoir a les mettres un par un
export default function Button({ children, className = '', ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={`btn bg-secondary text-white border-2 border-transparent rounded-md hover:scale-110 hover:border-accent hover:border-2 hover:cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}
