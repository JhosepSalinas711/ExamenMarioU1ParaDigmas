interface props {
    label: string; 
    color?: string;
}

export const GameBadge = ({label, color = "bg-gray-500"}: props) => {
    return (
        <span className={`inline-block px-2 py-1 text-xs font-semibold text-white rounded ${color}`}>
            {label}
        </span>
    )
}