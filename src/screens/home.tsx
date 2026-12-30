import { CalendarDays, ChevronRight, Clock, Wallet } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Body } from "@/components/shell"
import { BottomNav } from "@/components/bottom-nav"
import { useStore } from "@/store"
import { TODAY, WORKPLACE, dateText, formatShift, hoursText, monthSummary, shiftOn, weekMinutes, won } from "@/data"

export function HomeScreen() {
  const { state, go } = useStore()
  const saved = state.saved
  const today = shiftOn(saved, TODAY)
  const month = saved && monthSummary(saved)

  return (
    <>
      <header className="flex h-14 shrink-0 items-center justify-between px-5">
        <span className="text-xl font-extrabold tracking-tight">CHECKMATE</span>
        <span className="text-xs text-muted-foreground">
          {WORKPLACE.name} · 시급 {won(WORKPLACE.wage)}
        </span>
      </header>
      <Body className="space-y-4 bg-neutral-50 pt-2">
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <Clock className="size-4" /> 오늘의 근무
            </CardTitle>
            <span className="text-sm text-muted-foreground">{dateText(TODAY)}</span>
          </CardHeader>
          <CardContent>
            {today ? (
              <div className="rounded-lg bg-muted p-4">
                <p className="font-semibold tabular-nums">{formatShift(today)}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{WORKPLACE.name}</p>
              </div>
            ) : (
              <div className="rounded-lg border border-dashed p-4 text-center text-sm text-muted-foreground">
                {saved ? "오늘은 근무가 없는 날이에요." : "등록된 근무 일정이 없어요."}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Wallet className="size-4" /> {TODAY.getMonth() + 1}월 예상 급여
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className={`text-3xl font-bold tracking-tight ${month ? "" : "text-muted-foreground"}`}>{month ? won(month.pay) : "- 원"}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {month ? `근무 ${month.count}일 · ${hoursText(month.minutes)} 기준 (휴게시간 제외 전)` : "근무 일정을 등록하면 표시돼요."}
            </p>
          </CardContent>
        </Card>

        {/* 이동할 수 있는 카드만 화살표를 표시하고 카드 전체를 누를 수 있게 한다 */}
        <button
          type="button"
          onClick={() => go("manage")}
          className="group block w-full rounded-xl text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <Card className="transition-colors group-hover:bg-muted">
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <CalendarDays className="size-4" /> 근무 일정
              </CardTitle>
              <ChevronRight className="size-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {saved ? `매주 ${saved.days.join(" · ")} 근무 · 주 ${hoursText(weekMinutes(saved))}` : "등록된 근무 일정이 없어요."}
              </p>
            </CardContent>
          </Card>
        </button>
      </Body>
      <BottomNav active="홈" />
    </>
  )
}
