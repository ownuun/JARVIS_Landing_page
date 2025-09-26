"use client"

import React, { useState } from "react"

const ProblemVideo = ({
    title,
    description,
    videoSrc,
    isActive,
    onClick
}: {
    title: string
    description: string
    videoSrc: string
    isActive: boolean
    onClick: () => void
}) => (
    <div
        className={`cursor-pointer transition-all duration-300 ${isActive ? 'scale-105 shadow-lg' : 'hover:scale-102'
            }`}
        onClick={onClick}
    >
        <div className="bg-card rounded-lg p-6 border border-border">
            <div className="aspect-square bg-muted rounded-lg mb-4 overflow-hidden">
                <video
                    className="w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                >
                    <source src={videoSrc} type="video/mp4" />
                    브라우저가 비디오를 지원하지 않습니다.
                </video>
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
        </div>
    </div>
)

export function ProblemSection() {
    const [activeVideo, setActiveVideo] = useState(0)

    const problems = [
        {
            title: "복잡한 채팅 인터페이스",
            description: "기존 AI 도구들의 복잡한 UI로 인해 학습 흐름이 끊어지고 집중력이 분산됩니다.",
            videoSrc: "/mp4/gpt.mp4"
        },
        {
            title: "단발적 질문-답변의 한계",
            description: "한 번의 질문과 답변으로 끝나고, 지식이 체계적으로 정리되지 않습니다.",
            videoSrc: "/mp4/perplexity.mp4"
        },
        {
            title: "맥락 손실 문제",
            description: "매번 새로운 대화를 시작해야 하고, 이전 맥락을 잃어버립니다.",
            videoSrc: "/mp4/gemini.mp4"
        }
    ]

    return (
        <section id="problem-section" className="w-full px-5 py-16 md:py-24 bg-muted/30">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-4">
                        기존 AI 도구들의 문제점
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        현재 사용하고 있는 AI 도구들이 학습에 미치는 불편함들을 확인해보세요.
                        JARVIS가 이 모든 문제들을 해결합니다.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    {problems.map((problem, index) => (
                        <ProblemVideo
                            key={index}
                            title={problem.title}
                            description={problem.description}
                            videoSrc={problem.videoSrc}
                            isActive={activeVideo === index}
                            onClick={() => setActiveVideo(index)}
                        />
                    ))}
                </div>

                <div className="text-center">
                    <div className="bg-card rounded-xl border border-border p-8 md:p-12 shadow-sm">
                        <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
                            이런 문제들, 이제 그만!
                        </h3>
                        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                            JARVIS는 Alt + 1로 시작하는 비간섭적 학습 경험을 제공합니다.
                            복잡한 UI 없이, 지식 트리로 체계적인 학습을 경험하세요.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                            <div className="bg-muted/50 rounded-lg p-4 text-center">
                                <div className="w-3 h-3 bg-primary rounded-full mx-auto mb-2"></div>
                                <span className="text-sm font-medium text-foreground">비간섭적 학습</span>
                            </div>
                            <div className="bg-muted/50 rounded-lg p-4 text-center">
                                <div className="w-3 h-3 bg-primary rounded-full mx-auto mb-2"></div>
                                <span className="text-sm font-medium text-foreground">구조화된 탐색</span>
                            </div>
                            <div className="bg-muted/50 rounded-lg p-4 text-center">
                                <div className="w-3 h-3 bg-primary rounded-full mx-auto mb-2"></div>
                                <span className="text-sm font-medium text-foreground">영구 자산화</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
