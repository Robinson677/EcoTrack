import type { ActivityEmission } from "@/types/carbon";
import { formatCo2, formatDistance, formatQuantity } from "@/lib/utils/format";

interface ActivityListProps {
  activities: ActivityEmission[];
}

function getActivityDetail(activity: ActivityEmission): string {
  if (activity.distanceKm) {
    return formatDistance(activity.distanceKm);
  }
  if (activity.quantity && activity.unit) {
    return formatQuantity(activity.quantity, activity.unit);
  }
  return "Detectada";
}

export function ActivityList({ activities }: ActivityListProps) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500">
        Actividades detectadas
      </h3>
      <ul className="space-y-3">
        {activities.map((activity, index) => (
          <li
            key={`${activity.type}-${index}`}
            className="flex flex-col gap-1 rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="font-medium text-gray-900">{activity.label}</p>
              <p className="text-sm text-gray-600">
                {getActivityDetail(activity)}
              </p>
              {activity.note && (
                <p className="mt-1 text-xs text-amber-700">{activity.note}</p>
              )}
            </div>
            <p className="text-sm font-semibold text-eco-700 sm:text-base">
              {formatCo2(activity.emissionKg)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
