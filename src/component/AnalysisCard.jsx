import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../components/ui/tooltip"
import { Info } from "lucide-react"

export function AnalysisCard({ title, info, children }) {
  return (
    <Card className="w-full ">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>{title}</CardTitle>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <button className="text-gray-500 hover:text-gray-700">
                <Info size={16} />
              </button>
            </TooltipTrigger>
            <TooltipContent>
              <p className="w-[300px]">{info}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  )
}
