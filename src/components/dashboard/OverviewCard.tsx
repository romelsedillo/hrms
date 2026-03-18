type OverviewCardProps = {
  title: string
  value: string | number
  icon?: React.ReactNode
  color?: string
}

export default function OverviewCard({ title, value, icon, color = "bg-blue-500" }: OverviewCardProps) {
  return (
    <div className={`rounded-xl p-4 text-white shadow-md ${color}`}>
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-medium">{title}</h4>
          <p className="text-2xl font-semibold">{value}</p>
        </div>
        <div className="text-3xl">{icon}</div>
      </div>
    </div>
  )
}
