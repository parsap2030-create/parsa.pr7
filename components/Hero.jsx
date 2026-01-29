import Image from 'next/image'
import React from 'react'

function Hero() {
  return (
    <div className='w-full h-[680px] flex'>
      <div className='w-1/2 h-full flex items-center justify-center'>
        <div className='w-[600px] h-[500px] text-slate-200 space-y-5'>
          <p className='text-slate-200 text-6xl mt-10 ml-8'>Football Story</p>
          <p className=' text-5xl ml-8 space-y-80'>This Is <span className='text-amber-300'>Parsa In Mdrid</span></p>
          <p className='ml-8'>Parsa in <span className='text-cyan-500'>real madrid</span> and <span className='text-cyan-500'>liverpool</span> is the <span className='text-cyan-500'>best pleyer in the word</span> and he has 6 blond dor gold ball and he score 1300 goal and 400 asist and parsa he is biluoner and tiliuner parsa 6.7 fit and very butyful wife is porfecr and nice face and parsa is realy like that wife parsa 27 yaers old and his wife is 23 yarse old and parsa is nice life and parsa have plan in life and parsa i like raly god  </p>
          <button className='px-4 py-2 text-lg border-[1px] border-red-700 rounded-sm shadow-[0_0_80px_red] ml-8'>More Product`s</button>
        </div>

      </div>
      <div className='w-1/2 h-full flex items-center justify-center'></div>
      <Image src={'/1lgnvb8s.jpeg'} width={500} height={500} className='rounded-2xl shadow-[0_0_170px_red] m-16' />
      

    </div>
  )
}

export default Hero
