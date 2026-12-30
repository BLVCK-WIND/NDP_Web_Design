import data from "@/data/projects.json";

export type ProjectType = "landing" | "management" | "booking";

export type ProjectMedia = {
  kind: "image" | "video";
  url: string;
  alt: string;
  poster: string | null;
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  problem: string;
  type: ProjectType;
  coverImage: string | null;
  liveUrl: string | null;
  media: ProjectMedia[];
};

export const projectTypeLabels: Record<ProjectType, string> = {
  landing: "Landing page",
  management: "Quản lý",
  booking: "Đặt bàn",
};

/** Chỉ có dự án công khai, đã xếp thứ tự (xem scripts/pull-projects.mjs). */
export const projects = data as Project[];

/** Nội dung chưa viết xong thì ẩn, không để khách thấy dòng nhắc việc. */
export function isWritten(text: string) {
  return text !== "" && !text.includes("[CẦN BỔ SUNG]");
}
