import Header from '../components/header.tsx'
import Can from '../components/can.tsx'
import CircleButton from '../components/circle_button.tsx'
import Information from '../components/information.tsx'
import TextButton from '../components/text_button.tsx'
import IconButton from '../components/icon_button.tsx'
import { cans } from '../const/cans.ts'
import { useState } from 'react'

function Home() {

  const [selectedCan, setSelectedCan] = useState(cans[0]);

  const handleCanChange = (direction: 'next' | 'prev') => {
    const currentIndex = cans.findIndex(can => can.name === selectedCan.name);
    let newIndex;
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % cans.length;
    } else {
      newIndex = (currentIndex - 1 + cans.length) % cans.length;
    }
    setSelectedCan(cans[newIndex]);
  };

  return (
    <>
      <div className={`pl-8 pr-8 min-h-screen text-white ${selectedCan.color} transition-colors duration-800`}>
        <Header />
            <main className="flex-1">
              <div className="flex flex-col gap-6">
                <div className="absolute text-center z-0 w-2/3 h-full rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-radial from-white to-transparent to-70% flex justify-center items-center">
                  <h1 className="font-EricaOne z-0">JUICY</h1>
                </div>
                <div className="flex w-full">
                  {cans.map((can) => (
                    <div
                    key={can.id} 
                    className="mx-auto">
                      <Can can_icon={can.icon} selected_can={selectedCan}/>
                    </div>
                  ))
                }
                  <div className="flex flex-col gap-4 mt-80">
                    <CircleButton amount={500} selected={true}/>
                    <CircleButton amount={100} selected={false}/>
                    <CircleButton amount={125} selected={false}/>
                  </div>	
                </div>
                <div className="relative h-40 w-full flex justify-center items-center">
                  {cans.map((can) => (
                    <div
                      key={can.id}
                      className={`
                        absolute inset-0 flex flex-col duration-500
                        ${can.id === selectedCan.id ? 'animate-fade-in-up' : 'pointer-events-none animate-fade-out-up'}
                      `}
                    >
                      <Information info={can.info} name={can.name}/>
                    </div>
                  ))}
                </div>
                <TextButton/>
                <div className ="flex justify-center gap-4">
                  <IconButton label="<" onPress={() => handleCanChange('prev')}/>
                  <IconButton label=">" onPress={() => handleCanChange('next')}/>
                </div>
              </div>
            </main>
      </div>
    </>
  )
}

export default Home