import AiCodeReviews from "./bento/ai-code-reviews"
import RealtimeCodingPreviews from "./bento/real-time-previews"
import OneClickIntegrationsIllustration from "./bento/one-click-integrations-illustration"
import MCPConnectivityIllustration from "./bento/mcp-connectivity-illustration" // Updated import
import EasyDeployment from "./bento/easy-deployment"
import ParallelCodingAgents from "./bento/parallel-agents" // Updated import

const BentoCard = ({ title, description, Component }) => (
  <div className="overflow-hidden rounded-2xl border border-white/20 flex flex-col justify-start items-start relative">
    {/* Background with blur effect */}
    <div
      className="absolute inset-0 rounded-2xl"
      style={{
        background: "rgba(231, 236, 235, 0.08)",
        backdropFilter: "blur(4px)",
        WebkitBackdropFilter: "blur(4px)",
      }}
    />
    {/* Additional subtle gradient overlay */}
    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl" />

    <div className="self-stretch p-6 flex flex-col justify-start items-start gap-2 relative z-10">
      <div className="self-stretch flex flex-col justify-start items-start gap-1.5">
        <p className="self-stretch text-foreground text-lg font-normal leading-7">
          {title} <br />
          <span className="text-muted-foreground">{description}</span>
        </p>
      </div>
    </div>
    <div className="self-stretch h-72 relative -mt-0.5 z-10">
      <Component />
    </div>
  </div>
)

export function BentoSection() {
  const cards = [
    {
      title: "플로팅 에이전트",
      description: "Alt + 1로 즉시 질문하고 답변을 받으세요.",
      Component: AiCodeReviews,
    },
    {
      title: "지식 트리 시각화",
      description: "질문과 답변이 유기적으로 연결된 마인드맵을 확인하세요.",
      Component: RealtimeCodingPreviews,
    },
    {
      title: "Placeholder 시스템",
      description: "비용 효율적인 답변 생성을 위한 스마트한 예비 노드.",
      Component: OneClickIntegrationsIllustration,
    },
    {
      title: "라이브러리 앱",
      description: "모든 지식 트리를 영구적으로 저장하고 관리하세요.",
      Component: MCPConnectivityIllustration,
    },
    {
      title: "Multi-drag 확장",
      description: "답변에서 여러 개념을 한 번에 선택하여 트리를 확장하세요.",
      Component: ParallelCodingAgents,
    },
    {
      title: "컨텍스트 체인",
      description: "루트부터 현재까지의 문맥을 유지하며 일관된 학습을 경험하세요.",
      Component: EasyDeployment,
    },
  ]

  return (
    <section className="w-full px-5 flex flex-col justify-center items-center overflow-visible bg-transparent">
      <div className="w-full py-8 md:py-16 relative flex flex-col justify-start items-start gap-6">
        <div className="w-[547px] h-[938px] absolute top-[614px] left-[80px] origin-top-left rotate-[-33.39deg] bg-primary/10 blur-[130px] z-0" />
        <div className="self-stretch py-8 md:py-14 flex flex-col justify-center items-center gap-2 z-10">
          <div className="flex flex-col justify-start items-center gap-4">
            <h2 className="w-full max-w-[655px] text-center text-foreground text-4xl md:text-6xl font-semibold leading-tight md:leading-[66px]">
              JARVIS의 핵심 기능
            </h2>
            <p className="w-full max-w-[600px] text-center text-muted-foreground text-lg md:text-xl font-medium leading-relaxed">
              비간섭적 학습, 구조화된 탐색, 영구 자산화를 통해 지식의 폭과 깊이를 동시에 탐색하는 혁신적인 학습 경험을 제공합니다.
            </p>
          </div>
        </div>
        <div className="self-stretch grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 z-10">
          {cards.map((card) => (
            <BentoCard key={card.title} {...card} />
          ))}
        </div>
      </div>
    </section>
  )
}
