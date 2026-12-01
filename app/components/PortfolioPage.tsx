'use client'

import Navigation from './Navigation'
import AboutSection from './AboutSection'
import WorkSection from './WorkSection'
import ToolsSection from './ToolsSection'
import CertificationSection from './CertificationSection'

export default function PortfolioPage() {
  return (
    <div className="bg-white box-border flex flex-col gap-6 items-center justify-start px-4 sm:px-6 pt-32 pb-6 relative w-full min-h-dvh xl:min-h-[max(100dvh,900px)]">
      
      {/* Navigation */}
      <Navigation activeTab="about" />
      
      {/* Main Content - Two Column Layout */}
      <main className="w-full max-w-[1280px] flex flex-col xl:flex-row gap-6 flex-1 min-h-0">
        
        {/* Left Column - Single About Card */}
        <div className="w-full xl:w-1/2 min-h-[250px] xl:min-h-0 xl:h-full">
          <AboutSection />
        </div>

        {/* Right Column - Mobile Stack / Desktop grid: top trio and Executive Insights share height evenly */}
        <div className="w-full xl:w-1/2 flex flex-col xl:grid xl:grid-cols-2 xl:grid-rows-[minmax(210px,1fr)_minmax(160px,1fr)_minmax(260px,2fr)] gap-4 xl:h-full min-h-0">
          
          {/* Peak Coach - Mobile: stacked, Desktop: Top left (spans 1x2) */}
          <div className="xl:col-span-1 xl:row-span-2 min-h-[250px] xl:min-h-0 h-full">
            <WorkSection title="Peak Coach" subtitle="AI Coach for Engagement Data" workUrl="/work/ai-coach" />
          </div>

          {/* Tools - Mobile: stacked, Desktop: Top right (spans 1x1) */}
          <div className="xl:col-span-1 xl:row-span-1 min-h-[250px] xl:min-h-0 h-full">
            <ToolsSection />
          </div>

          {/* Certification - Mobile: stacked, Desktop: Middle right (spans 1x1) */}
          <div className="xl:col-span-1 xl:row-span-1 min-h-[250px] xl:min-h-0 h-full">
            <CertificationSection />
          </div>

          {/* Executive Insights - Mobile: stacked, Desktop: Bottom (spans 2x1) */}
          <div className="xl:col-span-2 xl:row-span-1 min-h-[250px] xl:min-h-0 h-full">
            <WorkSection 
              title="Executive Insights" 
              subtitle="Strategic Level view for the C Suite" 
              workUrl="/work/executive-insights" 
              showImage={true}
              fixedHeight={true}
              imageSrc="/assets/insights/Macbook-exec.png"
            />
          </div>

        </div>
        
      </main>
    </div>
  )
}
