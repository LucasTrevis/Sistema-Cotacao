
type ButtonProps = {
    onClick? : () => void
    children? : React.ReactNode
    className?: string
}

export default function Button({ onClick, children, className } : ButtonProps){
    return(
        <button onClick={onClick} className={`p-4 rounded-2xl ${className}`}>
            {children}
        </button>
    )
}