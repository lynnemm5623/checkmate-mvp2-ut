import { Paperclip, PencilLine } from "lucide-react"
import { AppBar, Body, BottomBar } from "@/components/shell"
import { Button } from "@/components/ui/button"
import { OptionCard } from "@/components/option-card"
import { ScheduleSummary } from "@/components/schedule-summary"
import { useStore } from "@/store"

// 등록 전: 등록 방식 선택 / 등록 후: 등록된 근무표 조회와 수정
export function RegularScreen() {
  const { state, back, go, toast, editSaved } = useStore()
  if (state.saved)
    return (
      <>
        <AppBar title="정기 근무표 관리" onBack={back} />
        <Body className="pt-4">
          <ScheduleSummary schedule={state.saved} />
        </Body>
        <BottomBar>
          <Button size="lg" className="w-full" onClick={editSaved}>
            근무표 수정하기
          </Button>
        </BottomBar>
      </>
    )
  return (
    <>
      <AppBar title="정기 근무표 등록" onBack={back} />
      <Body className="pt-4">
        <h2 className="text-2xl leading-snug font-bold">
          근무 요일과 시간을
          <br />
          등록해 주세요
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">등록 방식을 선택해 주세요.</p>
        <div className="mt-8 space-y-3">
          <OptionCard icon={PencilLine} title="직접 입력하기" desc="근무 요일과 시간을 하나씩 직접 입력해요." onClick={() => go("setup")} />
          <OptionCard
            icon={Paperclip}
            title="근무표 이미지 또는 파일 첨부하기"
            desc="가지고 있는 근무표 사진이나 파일을 올려요."
            onClick={() => toast("지금은 사용할 수 없는 기능이에요.")}
          />
        </div>
      </Body>
    </>
  )
}
