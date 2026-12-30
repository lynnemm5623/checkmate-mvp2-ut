import { CalendarClock, Repeat } from "lucide-react"
import { AppBar, Body } from "@/components/shell"
import { OptionCard } from "@/components/option-card"
import { useStore } from "@/store"

export function ManageScreen() {
  const { back, go } = useStore()
  return (
    <>
      <AppBar title="근무 일정 관리" onBack={back} />
      <Body className="pt-4">
        <h2 className="text-2xl leading-snug font-bold">
          어떤 일정을
          <br />
          관리할까요?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          정기 근무표는 매주 똑같이 반복되고, 일시적인 일정은 선택한 날짜에만 적용돼요.
        </p>
        <div className="mt-8 space-y-3">
          <OptionCard icon={Repeat} title="정기 근무표 관리" desc="매주 반복되는 근무일정을 등록하고 관리해요." onClick={() => go("regular")} />
          <OptionCard
            icon={CalendarClock}
            title="일시적인 일정 관리"
            desc="대타, 휴무 등 특정 날짜의 근무일정을 추가하거나 변경해요."
            onClick={() => go("calendar")}
          />
        </div>
      </Body>
    </>
  )
}
