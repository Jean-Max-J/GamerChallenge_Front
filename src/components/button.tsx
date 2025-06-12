export default function Button({ children, onClick, className, type = "button", id }: { children: React.ReactNode; onClick?: () => void; className?: string; type?: "button" | "submit" | "reset"; id?: string }) {
    return (
        <button id={id} type={type} onClick={onClick} className={`btn bg-secondary border-2 border-transparent rounded-md hover:scale-110 hover:border-accent hover:border-2 hover:cursor-pointer ${className}`}>
            {children}
        </button>
    );
}