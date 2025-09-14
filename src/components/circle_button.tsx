type Props = {
    amount: number;
    selected: boolean;
}

export default function CircleButton({ amount, selected }: Props) {
    return (
        <button className={`w-16 h-16 rounded-full hover:scale-105 transition-all ${selected ?  "text-black bg-white" : "text-white bg-black/20"}`}>
            <p className="text-base">{amount}</p>
            <p className="text-base">ML</p>
        </button>
    );
}
