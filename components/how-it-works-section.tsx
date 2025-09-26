import React from "react"

const StepCard = ({ step, title, description, icon }: { step: number; title: string; description: string; icon: string }) => (
    <div className="flex flex-col items-center text-center space-y-4 p-6">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-2xl font-bold text-primary">
            {step}
        </div>
        <h3 className="text-xl font-semibold text-foreground">{title}</h3>
        <p className="text-muted-foreground leading-relaxed max-w-sm">{description}</p>
    </div>
)

export function HowItWorksSection() {
    const steps = [
        {
            step: 1,
            title: "Alt + 1로 호출",
            description: "어떤 화면에서든 Alt + 1을 눌러 플로팅 에이전트를 호출하세요.",
            icon: "⌨️"
        },
        {
            step: 2,
            title: "질문 입력",
            description: "궁금한 것을 자유롭게 질문하거나, 화면의 텍스트를 드래그하여 앵커 호출을 사용하세요.",
            icon: "❓"
        },
        {
            step: 3,
            title: "지식 트리 확장",
            description: "답변에서 관심 있는 부분을 Multi-drag로 선택하여 트리를 확장하거나, 추가 질문을 입력하세요.",
            icon: "🌳"
        },
        {
            step: 4,
            title: "라이브러리에 저장",
            description: "완성된 지식 트리는 자동으로 라이브러리 앱에 저장되어 언제든 다시 볼 수 있습니다.",
            icon: "💾"
        }
    ]

    return (
        <section id="how-it-works-section" className="w-full px-5 py-16 md:py-24">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-4">
                        JARVIS 사용법
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        단 4단계로 시작하는 지능형 학습 트리 경험
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step) => (
                        <StepCard key={step.step} {...step} />
                    ))}
                </div>
            </div>
        </section>
    )
}
