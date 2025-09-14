interface Props {
    label: string;
    onPress: () => void;
}

export default function IconButton({ label, onPress }: Props) {
    return (
        <button className="w-12 h-12 rounded-full border-2 flex items-center justify-center hover:scale-105 transition-all z-30" onClick={onPress}>
            <p className="text-white text-3xl">{label}</p>
        </button>
    );
}
