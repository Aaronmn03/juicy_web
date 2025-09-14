import type { CanInfo } from "../types/canType";

interface Proops{
    can_icon: string;
    selected_can: CanInfo;
}

export default function Can({can_icon, selected_can}: Proops){
    
    return(
        <div className="flex justify-center items-center">
            <div className="absolute w-[850px] h-[850px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">  
                <img src={`../../public/${can_icon}/can.svg`} 
                    className={`
                    absolute h-4/5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20
                    duration-800
                    ${can_icon === selected_can.icon ? 'animate-slide-up-fade' : 'animate-flip-out-y'}
                    `}/>
                <img src={`../../public/${can_icon}/effect.svg`} 
                className={`
                    absolute h-4/5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10
                    duration-800
                    ${can_icon === selected_can.icon ? 'animate-zoom-in' : 'animate-zoom-out'}
                    `}/>
            </div>
        </div>
)
}

