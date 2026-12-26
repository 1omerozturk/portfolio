import { yurtPusulaDraft } from "./yurtpusulaContent";
import { sonVagonDraft } from "./sonVagonContent";
export const applicationIds = ["yurtpusula", "son-vagon"] as const;
export type ApplicationId = (typeof applicationIds)[number];
export const applications = {
  yurtpusula: {
    id: "yurtpusula",
    name: "YurtPusula",
    draft: yurtPusulaDraft,
    projectId: "vl7XoKnZ9M0EqLS0pTEL",
    projectTitle: "YurtPusula",
    testLink:"https://play.google.com/apps/testing/com.ozturkdev.yurtpusula"
  },
  "son-vagon": {
    id: "son-vagon",
    name: "Son Vagon",
    draft: sonVagonDraft,
    projectId: "",
    projectTitle: "Son Vagon",
    testLink:"https://play.google.com/apps/testing/com.ozturkdev.sonvagon"
  },
} as const;
export function isApplicationId(value: string): value is ApplicationId {
  return (applicationIds as readonly string[]).includes(value);
}
