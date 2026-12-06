"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "../../../components/ui/button";
import { ConfirmDialog } from "../../../components/ui/confirm-dialog";
import {
  openBrowserDraft,
  type DraftSession,
} from "../persistence/draft-session";
import { useResumePreview } from "../rendering/use-resume-preview";
import {
  availableTemplateIds,
  resolveAvailableTemplate,
  templateRegistry,
} from "../templates/registry";
import { CertificationFields } from "./certification-fields";
import { DocumentSettings } from "./document-settings";
import { EditorPreview } from "./editor-preview";
import { EducationFields } from "./education-fields";
import { ExperienceFields } from "./experience-fields";
import { OrganizationFields } from "./organization-fields";
import { PersonalFields } from "./personal-fields";
import { PdfDownload } from "./pdf-download";
import { PdfDownloadOptions } from "./pdf-download-options";
import { PhotoSettings } from "./photo-settings";
import { ProjectFields } from "./project-fields";
import { SectionSettings } from "./section-settings";
import { SkillFields } from "./skill-fields";
import { TemplateSettings } from "./template-settings";
import { EditorValidationContext } from "./validation-context";

type Snapshot = ReturnType<DraftSession["getSnapshot"]>;

const statusLabels: Record<Snapshot["status"], string> = {
  loading: "Memuat draf",
  empty: "Belum ada draf tersimpan",
  pending: "Menunggu untuk disimpan",
  saving: "Menyimpan draf",
  saved: "Tersimpan di perangkat",
  resetting: "Menghapus draf",
  error: "Gagal menyimpan draf",
};

const errorLabels: Record<NonNullable<Snapshot["issue"]>, string> = {
  unavailable: "Penyimpanan browser tidak tersedia.",
  quota: "Ruang penyimpanan browser penuh.",
  "invalid-draft": "Draf tersimpan tidak dapat dibaca.",
  conflict:
    "Draf telah berubah di tab lain. Perubahan di tab ini belum tersimpan.",
};

const panelLabels = {
  content: "Konten",
  template: "Template",
  appearance: "Tampilan",
};

type Panel = keyof typeof panelLabels;

const panels: Panel[] = ["content", "template", "appearance"];

export function EditorWorkspace() {
  const session = useRef<DraftSession | null>(null);
  const preview = useRef<HTMLElement>(null);
  const editorPanel = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState<Snapshot>({
    status: "loading",
    resume: null,
    issue: null,
  });
  const [mode, setMode] = useState<"edit" | "preview">("edit");
  const previewResume = draft.status === "empty" ? null : draft.resume;
  const pdfPreview = useResumePreview(previewResume, draft.photo);
  const templateId = resolveAvailableTemplate(
    draft.resume?.design.templateId ?? "ats-classic",
  );
  const name = draft.resume?.personal.fullName?.trim();
  const [panel, setPanel] = useState<Panel>("content");
  const [invalidFields, setInvalidFields] = useState<ReadonlySet<string>>(
    new Set(),
  );
  const reportValidation = useCallback((field: string, invalid: boolean) => {
    setInvalidFields((previous) => {
      if (previous.has(field) === invalid) return previous;
      const next = new Set(previous);
      if (invalid) next.add(field);
      else next.delete(field);
      return next;
    });
  }, []);

  useEffect(() => {
    const { session: current, close } = openBrowserDraft();
    session.current = current;
    const pageUrl = new URL(window.location.href);
    let choice = availableTemplateIds.find(
      (id) => id === pageUrl.searchParams.get("template"),
    );
    const sync = () => {
      const snapshot = current.getSnapshot();
      if (choice && snapshot.resume && snapshot.status !== "loading") {
        const requested = choice;
        choice = undefined;
        pageUrl.searchParams.delete("template");
        window.history.replaceState(null, "", pageUrl);
        if (snapshot.resume.design.templateId !== requested) {
          current.dispatch({
            type: "selectTemplate",
            templateId: requested,
            updatedAt: new Date().toISOString(),
          });
          return;
        }
      }
      setDraft(snapshot);
    };
    const unsubscribe = current.subscribe(sync);
    sync();
    return () => {
      session.current = null;
      unsubscribe();
      void close();
    };
  }, []);

  const canEditTitle = Boolean(draft.resume) && draft.status !== "resetting";
  const canReset =
    draft.status !== "loading" &&
    draft.status !== "resetting" &&
    draft.issue !== "conflict" &&
    (Boolean(draft.resume) || draft.issue === "invalid-draft");
  const storageMessage = draft.issue
    ? errorLabels[draft.issue]
    : statusLabels[draft.status];

  return (
    <main className="flex h-dvh min-h-[28rem] flex-col overflow-clip lg:min-h-0">
      <header className="shrink-0 border-b border-border bg-surface">
        <div className="flex min-h-16 flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2">
          <Link
            href="/"
            aria-label="KarirKu, beranda"
            className="inline-flex min-h-11 items-center font-heading text-h3 font-semibold text-primary"
          >
            karirku.
          </Link>
          <h1 className="sr-only">Editor CV</h1>
          <label htmlFor="cv-title" className="sr-only">
            Judul CV
          </label>
          <input
            id="cv-title"
            className="ui-input min-w-0 flex-1 sm:max-w-64"
            placeholder="CV tanpa judul"
            value={draft.resume?.title ?? ""}
            disabled={!canEditTitle}
            onChange={(event) =>
              session.current?.dispatch({
                type: "setTitle",
                title: event.target.value,
                updatedAt: new Date().toISOString(),
              })
            }
          />
          <p
            role="status"
            aria-atomic="true"
            className={`w-full text-small sm:w-auto ${draft.issue ? "text-error" : "text-muted"}`}
          >
            {storageMessage}
          </p>
          {(draft.issue === "unavailable" || draft.issue === "quota") && (
            <Button
              variant="secondary"
              onClick={async () => {
                await session.current?.hydrate();
                await session.current?.flush();
              }}
            >
              Coba lagi
            </Button>
          )}
          <ConfirmDialog
            trigger="Reset draf"
            title="Hapus seluruh draf CV?"
            description="Isi draf, pengaturan dokumen, dan foto lokal yang tersimpan di browser ini akan dihapus."
            confirm="Hapus draf"
            unavailable={!canReset}
            onConfirm={() => {
              void session.current?.reset(true);
            }}
          />
          <Button
            variant="tertiary"
            className="ml-auto max-lg:hidden"
            onClick={() => preview.current?.focus()}
          >
            Pratinjau
          </Button>
          {canEditTitle &&
            draft.resume &&
            (templateId === "studio" && name ? (
              <PdfDownloadOptions
                key={draft.resume.id}
                resume={draft.resume}
                photo={draft.photo}
                preview={pdfPreview}
                fullName={name}
              />
            ) : (
              <PdfDownload name={name} preview={pdfPreview} />
            ))}
        </div>
        <p
          aria-live="polite"
          className={
            invalidFields.size ? "px-4 pb-2 text-small text-error" : "sr-only"
          }
        >
          {invalidFields.size
            ? `${invalidFields.size} kolom perlu diperbaiki. Perubahan pada kolom tersebut belum tersimpan.`
            : ""}
        </p>
      </header>

      <div
        role="group"
        aria-label="Mode editor"
        className="grid shrink-0 grid-cols-2 gap-2 border-b border-border bg-surface p-2 lg:hidden"
      >
        <Button
          variant={mode === "edit" ? "primary" : "secondary"}
          aria-controls="workspace-edit"
          aria-pressed={mode === "edit"}
          onClick={() => setMode("edit")}
        >
          Edit
        </Button>
        <Button
          variant={mode === "preview" ? "primary" : "secondary"}
          aria-controls="workspace-preview"
          aria-pressed={mode === "preview"}
          onClick={() => setMode("preview")}
        >
          Pratinjau
        </Button>
      </div>

      <div className="grid min-h-0 min-w-0 flex-1 grid-rows-[minmax(0,1fr)] lg:grid-cols-[27rem_minmax(0,1fr)] xl:grid-cols-[29rem_minmax(0,1fr)]">
        <section
          id="workspace-edit"
          aria-label="Pengaturan CV"
          className={`min-w-0 grid-rows-[auto_minmax(0,1fr)] border-border lg:grid lg:grid-cols-[4.5rem_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)] lg:border-r ${mode === "preview" ? "hidden" : "grid"}`}
        >
          <div
            role="group"
            aria-label="Bagian editor"
            className="grid grid-cols-4 gap-1 border-b border-border bg-canvas px-2 py-1.5 lg:flex lg:flex-col lg:gap-2 lg:overflow-y-auto lg:border-r lg:border-b-0 lg:px-1.5 lg:py-3"
          >
            {panels.map((item) => (
              <button
                key={item}
                type="button"
                className="editor-nav-item"
                aria-pressed={panel === item}
                aria-controls="workspace-panel"
                onClick={() => {
                  if (panel === item) return;
                  editorPanel.current?.scrollTo({ top: 0 });
                  setPanel(item);
                }}
              >
                <span
                  className="editor-nav-icon"
                  data-icon={item}
                  aria-hidden="true"
                />
                <span>{panelLabels[item]}</span>
              </button>
            ))}
            <Link href="/guide" className="editor-nav-item lg:mt-auto">
              <span
                className="editor-nav-icon"
                data-icon="help"
                aria-hidden="true"
              >
                ?
              </span>
              <span>Bantuan</span>
            </Link>
          </div>
          <div
            id="workspace-panel"
            ref={editorPanel}
            className="min-w-0 space-y-3 overflow-y-auto overscroll-y-contain bg-surface px-4 py-6 lg:px-6"
          >
            <h2 className="text-h3">{panelLabels[panel]}</h2>
            <div hidden={panel !== "content"}>
              {draft.resume && (
                <EditorValidationContext.Provider value={reportValidation}>
                  <fieldset
                    disabled={!canEditTitle}
                    className="min-w-0 space-y-6"
                  >
                    <PersonalFields
                      key={draft.resume.id}
                      personal={draft.resume.personal}
                      onChange={(fields) =>
                        session.current?.dispatch({
                          type: "updatePersonal",
                          fields,
                          updatedAt: new Date().toISOString(),
                        })
                      }
                    />
                    <EducationFields
                      key={draft.resume.id + "-education"}
                      entries={draft.resume.education}
                      dispatch={(action) => session.current?.dispatch(action)}
                    />
                    <ExperienceFields
                      key={draft.resume.id + "-experience"}
                      entries={draft.resume.experience}
                      dispatch={(action) => session.current?.dispatch(action)}
                    />
                    <OrganizationFields
                      key={draft.resume.id + "-organizations"}
                      entries={draft.resume.organizations}
                      dispatch={(action) => session.current?.dispatch(action)}
                    />
                    <SkillFields
                      key={draft.resume.id + "-skills"}
                      entries={draft.resume.skills}
                      dispatch={(action) => session.current?.dispatch(action)}
                    />
                    <CertificationFields
                      key={draft.resume.id + "-certifications"}
                      entries={draft.resume.certifications}
                      dispatch={(action) => session.current?.dispatch(action)}
                    />
                    <ProjectFields
                      key={draft.resume.id + "-projects"}
                      entries={draft.resume.projects}
                      dispatch={(action) => session.current?.dispatch(action)}
                    />
                  </fieldset>
                </EditorValidationContext.Provider>
              )}
            </div>
            {panel === "content" && draft.issue === "invalid-draft" && (
              <p className="text-small text-muted">
                Formulir tidak dapat dibuka karena draf tersimpan tidak dapat
                dibaca.
              </p>
            )}
            {panel === "template" && draft.resume && (
              <TemplateSettings
                templateId={templateId}
                disabled={!canEditTitle}
                onChange={(id) =>
                  session.current?.dispatch({
                    type: "selectTemplate",
                    templateId: id,
                    updatedAt: new Date().toISOString(),
                  })
                }
              />
            )}
            {panel === "appearance" && draft.resume && (
              <fieldset disabled={!canEditTitle} className="min-w-0 space-y-6">
                <DocumentSettings
                  key={`${draft.resume.id}-${templateId}-document`}
                  design={draft.resume.design}
                  templateId={templateId}
                  dispatch={(action) => session.current?.dispatch(action)}
                />
                {templateRegistry[templateId].supportsPhoto && (
                  <PhotoSettings
                    key={draft.resume.id + "-photo"}
                    present={Boolean(draft.photo)}
                    visible={
                      draft.resume.design.preferences[templateId]
                        ?.photoVisible !== false
                    }
                    onChange={(photo) => {
                      const current = session.current;
                      const snapshot = current?.getSnapshot();
                      if (
                        current &&
                        snapshot?.resume?.id === draft.resume?.id &&
                        snapshot?.status !== "resetting"
                      ) {
                        current.setPhoto(photo);
                      }
                    }}
                    onVisibility={(photoVisible) =>
                      session.current?.dispatch({
                        type: "updateDocumentStyle",
                        forTemplate: templateId,
                        style: { photoVisible },
                        updatedAt: new Date().toISOString(),
                      })
                    }
                  />
                )}
                <SectionSettings
                  key={`${draft.resume.id}-${templateId}-sections`}
                  design={draft.resume.design}
                  templateId={templateId}
                  dispatch={(action) => session.current?.dispatch(action)}
                />
              </fieldset>
            )}
          </div>
        </section>
        <section
          id="workspace-preview"
          ref={preview}
          tabIndex={-1}
          aria-labelledby="workspace-preview-heading"
          className={`min-w-0 overflow-y-auto overscroll-y-contain bg-preview-canvas px-4 py-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary lg:block lg:px-8 ${mode === "edit" ? "hidden" : ""}`}
        >
          <h2 id="workspace-preview-heading" className="text-h3">
            Pratinjau CV
          </h2>
          <EditorPreview
            key={draft.resume?.id}
            resume={previewResume}
            preview={pdfPreview}
            pdfVersions={
              templateId === "studio"
                ? {
                    selected:
                      draft.resume?.design.preferences.studio?.pdfVersion ??
                      "digital",
                    onChange: (pdfVersion) =>
                      session.current?.dispatch({
                        type: "updateDocumentStyle",
                        forTemplate: "studio",
                        style: { pdfVersion },
                        updatedAt: new Date().toISOString(),
                      }),
                  }
                : undefined
            }
          />
        </section>
      </div>
    </main>
  );
}
