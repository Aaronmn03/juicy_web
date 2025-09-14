interface InformationProps {
    info: string;
    name: string;
}

export default function Information({info, name}: InformationProps) {
    return(
        <div className="overflow-hidden">
            <h2 className="text-xl mb-5 font-NotoLight">{name}</h2>
            <h2 className="text-4xl w-1/4 font-NotoExtraLight">{info}</h2>
        </div>
    )
}