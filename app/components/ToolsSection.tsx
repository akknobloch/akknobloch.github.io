'use client'

import Image from 'next/image'


export default function ToolsSection() {
  return (
    <div className="bg-[#f7f7f9] box-border flex flex-col items-start justify-between overflow-clip pl-6 lg:pl-8 pr-6 lg:pr-0 py-6 lg:py-8 relative rounded-[32px] h-full min-h-[250px] lg:min-h-0">
      <h2 className="font-graphik font-medium leading-[0] not-italic relative shrink-0 text-[24px] text-black tracking-[-0.36px] m-0">
        <span className="leading-[26px]">Tools I Use</span>
      </h2>
      
      <div className="flex flex-col gap-2.5 w-full flex-1 justify-center min-h-0">
        <div className="bg-white box-border flex flex-wrap gap-1.5 items-center justify-between p-3 lg:p-2.5 relative rounded-[16px] lg:rounded-tl-[16px] lg:rounded-tr-none lg:rounded-bl-[16px] lg:rounded-br-none shadow-[0px_4px_13px_0px_rgba(0,0,0,0.15)] w-full max-w-full">
          {/* Figma */}
          <div className="bg-gray-700 flex items-center justify-center p-1.5 relative rounded-[10px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.3),0px_1px_3px_1px_rgba(0,0,0,0.15)] shrink-0 size-10 lg:size-8 overflow-hidden">
            <Image src="/assets/tools/Figma.svg" alt="Figma" width={32} height={32} className="w-5 h-5 lg:w-4 lg:h-4" />
          </div>
          
          {/* Cursor */}
          <div className="flex items-center justify-center relative rounded-[10px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.3),0px_1px_3px_1px_rgba(0,0,0,0.15)] shrink-0 size-10 lg:size-8 overflow-hidden">
            <Image src="/assets/tools/Cursor Logo Icon.jpeg" alt="Cursor" width={64} height={64} className="w-full h-full object-cover" />
          </div>
          
          {/* Webflow */}
          <div className="flex items-center justify-center relative rounded-[10px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.3),0px_1px_3px_1px_rgba(0,0,0,0.15)] shrink-0 size-10 lg:size-8 overflow-hidden">
            <Image src="/assets/tools/Webflow Logo Brand Assets.jpeg" alt="Webflow" width={64} height={64} className="w-full h-full object-cover" />
          </div>
          
          {/* Jitter */}
          <div className="flex items-center justify-center relative rounded-[10px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.3),0px_1px_3px_1px_rgba(0,0,0,0.15)] shrink-0 size-10 lg:size-8 overflow-hidden">
            <Image src="/assets/tools/jitter.jpeg" alt="Jitter" width={64} height={64} className="w-full h-full object-cover" />
          </div>
          
          {/* Git */}
          <div className="bg-white box-border flex items-center justify-center p-1.5 relative rounded-[10px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.3),0px_1px_3px_1px_rgba(0,0,0,0.15)] shrink-0 size-10 lg:size-8">
            <Image src="/assets/tools/git.svg" alt="Git" width={32} height={32} className="w-5 h-5 lg:w-4 lg:h-4" />
          </div>
          
          {/* HTML */}
          <div className="bg-white box-border flex items-center justify-center p-1.5 relative rounded-[10px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.3),0px_1px_3px_1px_rgba(0,0,0,0.15)] shrink-0 size-10 lg:size-8">
            <Image src="/assets/tools/html.svg" alt="HTML" width={32} height={32} className="w-5 h-5 lg:w-4 lg:h-4" />
          </div>
          
          {/* CSS */}
          <div className="bg-white box-border flex items-center justify-center p-1.5 relative rounded-[10px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.3),0px_1px_3px_1px_rgba(0,0,0,0.15)] shrink-0 size-10 lg:size-8">
            <Image src="/assets/tools/css.svg" alt="CSS" width={32} height={32} className="w-5 h-5 lg:w-4 lg:h-4" />
          </div>
        </div>
      </div>
    </div>
  )
}
