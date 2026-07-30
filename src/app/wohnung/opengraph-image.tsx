import { SITE_TITLE } from "@/lib/constants";
import { renderListingPreviewImage, size, contentType } from "./_shared-image";

export const runtime = "edge";
export const alt = SITE_TITLE;
export { size, contentType };

export default function OpengraphImage() {
  return renderListingPreviewImage();
}
