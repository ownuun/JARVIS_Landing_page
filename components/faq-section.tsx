"use client"

import type React from "react"
import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqData = [
  {
    question: "JARVIS는 무엇이고 누구를 위한 도구인가요?",
    answer:
      "JARVIS는 지능형 학습 트리 도구로, 학습자들이 지식을 체계화하고 효율적으로 탐색할 수 있도록 도와줍니다. 개인 학습자부터 교육 기관, 기업의 지식 관리팀까지 모든 분야에서 활용할 수 있습니다.",
  },
  {
    question: "플로팅 에이전트는 어떻게 작동하나요?",
    answer:
      "Ctrl 키를 두 번 연속으로 누르면 화면 위에 플로팅 에이전트가 나타납니다. 질문을 입력하거나 화면의 텍스트를 드래그하여 앵커 호출을 사용할 수 있으며, 답변 후에는 지식 트리가 시각화됩니다.",
  },
  {
    question: "Placeholder 시스템이란 무엇인가요?",
    answer:
      "Placeholder는 아직 답변이 생성되지 않은 예비 노드입니다. 답변에서 여러 개념을 Multi-drag로 선택하면 AI 호출 없이 노드 구조부터 빠르게 잡을 수 있어 비용을 절약하고 학습 속도를 높입니다.",
  },
  {
    question: "무료 플랜에는 무엇이 포함되어 있나요?",
    answer:
      "무료 플랜에는 일일 10개 질문 제한, 단일 지식 트리, 기본 시각화 기능, 라이브러리 앱 기본 저장, 커뮤니티 지원이 포함됩니다. 개인 학습자들이 JARVIS를 체험하기에 적합합니다.",
  },
  {
    question: "지식 트리는 어떻게 확장되나요?",
    answer:
      "답변에서 관심 있는 부분을 Cmd/Ctrl 키를 이용해 여러 텍스트를 선택하고 Enter를 누르면, 현재 노드 아래에 선택한 개수만큼의 자식 노드가 Placeholder 상태로 생성됩니다. 이를 클릭하여 질문을 입력하면 트리가 확장됩니다.",
  },
  {
    question: "내 데이터는 안전한가요?",
    answer:
      "네, 안전합니다. JARVIS는 엔터프라이즈급 보안 조치를 사용하며, 모든 데이터는 암호화되어 전송됩니다. 사용자의 지식 트리는 개인 계정에 안전하게 저장되며, 명시적 동의 없이는 외부로 공유되지 않습니다.",
  },
]

interface FAQItemProps {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}

const FAQItem = ({ question, answer, isOpen, onToggle }: FAQItemProps) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    onToggle()
  }
  return (
    <div
      className={`w-full bg-[rgba(231,236,235,0.08)] shadow-[0px_2px_4px_rgba(0,0,0,0.16)] overflow-hidden rounded-[10px] outline outline-1 outline-border outline-offset-[-1px] transition-all duration-500 ease-out cursor-pointer`}
      onClick={handleClick}
    >
      <div className="w-full px-5 py-[18px] pr-4 flex justify-between items-center gap-5 text-left transition-all duration-300 ease-out">
        <div className="flex-1 text-foreground text-base font-medium leading-6 break-words">{question}</div>
        <div className="flex justify-center items-center">
          <ChevronDown
            className={`w-6 h-6 text-muted-foreground-dark transition-all duration-500 ease-out ${isOpen ? "rotate-180 scale-110" : "rotate-0 scale-100"}`}
          />
        </div>
      </div>
      <div
        className={`overflow-hidden transition-all duration-500 ease-out ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}
        style={{
          transitionProperty: "max-height, opacity, padding",
          transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <div
          className={`px-5 transition-all duration-500 ease-out ${isOpen ? "pb-[18px] pt-2 translate-y-0" : "pb-0 pt-0 -translate-y-2"}`}
        >
          <div className="text-foreground/80 text-sm font-normal leading-6 break-words">{answer}</div>
        </div>
      </div>
    </div>
  )
}

export function FAQSection() {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set())
  const toggleItem = (index: number) => {
    const newOpenItems = new Set(openItems)
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index)
    } else {
      newOpenItems.add(index)
    }
    setOpenItems(newOpenItems)
  }
  return (
    <section className="w-full pt-[66px] pb-20 md:pb-40 px-5 relative flex flex-col justify-center items-center">
      <div className="w-[300px] h-[500px] absolute top-[150px] left-1/2 -translate-x-1/2 origin-top-left rotate-[-33.39deg] bg-primary/10 blur-[100px] z-0" />
      <div className="self-stretch pt-8 pb-8 md:pt-14 md:pb-14 flex flex-col justify-center items-center gap-2 relative z-10">
        <div className="flex flex-col justify-start items-center gap-4">
          <h2 className="w-full max-w-[435px] text-center text-foreground text-4xl font-semibold leading-10 break-words">
            자주 묻는 질문
          </h2>
          <p className="self-stretch text-center text-muted-foreground text-sm font-medium leading-[18.20px] break-words">
            JARVIS에 대해 알아야 할 모든 것과 학습 워크플로우를 혁신하는 방법
          </p>
        </div>
      </div>
      <div className="w-full max-w-[600px] pt-0.5 pb-10 flex flex-col justify-start items-start gap-4 relative z-10">
        {faqData.map((faq, index) => (
          <FAQItem key={index} {...faq} isOpen={openItems.has(index)} onToggle={() => toggleItem(index)} />
        ))}
      </div>
    </section>
  )
}
