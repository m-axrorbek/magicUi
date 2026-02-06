import React from "react"
import { Lens } from "@/components/ui/lens"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import { Home, Search, Settings } from "lucide-react"

import { Dock, DockIcon } from "@/components/ui/dock"

import { Globe } from "@/components/ui/globe"

import { NumberTicker } from "@/components/ui/number-ticker"

import { Pointer } from "@/components/ui/pointer"

import { motion } from "motion/react"

import { Confetti } from "@/components/ui/confetti"

import { VideoText } from "@/components/ui/video-text"





import {
  AnimatedSpan,
  Terminal,
  TypingAnimation,
} from "@/components/ui/terminal"


export default function App() {


  return (<div className="pl-2">

    <div className="">

     <div className="fixed right-5">
       <Lens>
        <img className="border-2" src="https://images.unsplash.com/photo-1736606355698-5efdb410fe93?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="image placeholder"
          width={500}
          height={500} />
      </Lens>
     </div>


      <Terminal>
        <TypingAnimation delay={0}>Assalomu Alaykum</TypingAnimation>
        <AnimatedSpan delay={900} className="text-blue-500">
          Hayotdan zavq olgingiz kelsa ishlang
        </AnimatedSpan>
        <TypingAnimation delay={1600}>chunki hozir puliz yo'q</TypingAnimation>
        <TypingAnimation delay={2400}>A U F</TypingAnimation>
        <AnimatedSpan delay={3200} className="text-green-500">
          - yolg'iz it hali ham uysiz
        </AnimatedSpan>
      </Terminal>
    </div>

    <div className="text-8xl font-medium tracking-tighter whitespace-pre-wrap text-black dark:text-white">
      <NumberTicker value={100} />
    </div>


    <div className="fixed top-0 right-3"> <Dock>
      <DockIcon>
        <Home />
      </DockIcon>
      <DockIcon>
        <Settings />
      </DockIcon>
      <DockIcon>
        <Search />
      </DockIcon>
    </Dock></div>

    <Confetti />


    <div className="bottom-5 right-3">
      <Globe />
      <div className="relative h-[500px] w-full overflow-hidden">
        <VideoText src="https://cdn.magicui.design/ocean-small.webm">OCEAN</VideoText>
      </div>
    </div>

    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:grid-rows-2">
      <div className="border-border rounded-lg border p-4">
        <div className="relative flex h-40 flex-col items-center justify-center">
          <h3 className="text-xl font-semibold">Animated Pointer</h3>
          <p className="text-muted-foreground text-sm">Animated pointer</p>
        </div>
        <Pointer>
          <motion.div
            animate={{
              scale: [0.8, 1, 0.8],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-pink-600"
            >
              <motion.path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill="currentColor"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </svg>
          </motion.div>
        </Pointer>
      </div>
      <div className="border-border rounded-lg border p-4">
        <div className="relative flex h-40 flex-col items-center justify-center">
          <h3 className="text-xl font-semibold">Colored Pointer</h3>
          <p className="text-muted-foreground text-sm">
            A custom pointer with different color
          </p>
        </div>
        <Pointer className="fill-blue-500" />
      </div>
      <div className="border-border rounded-lg border p-4">
        <div className="relative flex h-40 flex-col items-center justify-center">
          <h3 className="text-xl font-semibold">Custom Shape</h3>
          <p className="text-muted-foreground text-sm">
            A pointer with a custom SVG shape
          </p>
        </div>
        <Pointer>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="10" className="fill-purple-500" />
            <circle cx="12" cy="12" r="5" className="fill-white" />
          </svg>
        </Pointer>
      </div>
      <div className="border-border rounded-lg border p-4">
        <div className="relative flex h-40 flex-col items-center justify-center">
          <h3 className="text-xl font-semibold">Emoji Pointer</h3>
          <p className="text-muted-foreground text-sm">
            Using an emoji as a custom pointer
          </p>
        </div>
        <Pointer>
          <div className="text-2xl">👆</div>
        </Pointer>
      </div>
    </div>




    <div className="fixed bottom-5 right-3">
      <AnimatedThemeToggler />
    </div>


  </div>



  )



}




