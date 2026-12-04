import type { Metadata } from "next";
import { EditorWorkspace } from "../../features/cv/editor/editor-workspace";

export const metadata: Metadata = {
  title: "Editor CV | KarirKu",
  robots: { index: false, follow: false },
};

export default function BuilderPage() {
  return <EditorWorkspace />;
}
