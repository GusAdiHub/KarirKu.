import {
  Font,
  Image as PdfImage,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
  type TextProps,
  type ViewProps,
} from "@react-pdf/renderer";
import { Fragment } from "react";
import { safeHttpUrl } from "../../../lib/safe-http-url";
import type { SectionId } from "../model/design";
import type { Resume } from "../model/resume";
import { breakLongWord, createWordBreaker } from "../rendering/break-long-word";
import { createResumeDocument } from "../rendering/resume-document";
import { resolveDocumentFont } from "./document-fonts";
import type { AvailableTemplateId } from "./registry";

// Nama 22 pt memerlukan pilihan pemenggalan yang lebih rapat.
const breakLongName = createWordBreaker(12);
const breakSidebarWord = createWordBreaker(7);
const breakSidebarName = createWordBreaker(5);
const fontFamilies = new Map<string, string>();
const skillCategories = {
  technical: "Teknis",
  soft: "Soft skill",
  tools: "Alat",
  languages: "Bahasa",
};
const styles = StyleSheet.create({
  page: { color: "#171717", backgroundColor: "#FFFFFF" },
  classicHeader: { marginBottom: 10 },
  classicName: { textAlign: "center" },
  graduateHeader: { marginBottom: 14 },
  nordicHeader: { marginBottom: 18 },
  executiveHeader: {
    paddingHorizontal: 16,
    paddingVertical: 13,
    marginBottom: 16,
  },
  horizonHeader: { marginBottom: 10 },
  horizonRow: { flexDirection: "row", alignItems: "flex-start" },
  horizonSidebar: {
    width: "32%",
    // Kolom utama menetapkan offsetnya sendiri saat sidebar habis di halaman awal.
    marginRight: "-32%",
    paddingHorizontal: 11,
    paddingVertical: 11,
    color: "#171717",
  },
  horizonMain: { width: "100%", paddingLeft: "36%" },
  horizonName: { fontSize: 17 },
  horizonPhoto: { width: 58, height: 58, objectFit: "cover", marginBottom: 9 },
  studioHeader: {
    marginRight: "12%",
    marginBottom: 17,
    paddingHorizontal: 14,
    paddingVertical: 15,
    borderLeftWidth: 7,
  },
  studioIdentity: { flexDirection: "row", alignItems: "flex-start", gap: 11 },
  studioCopy: { flex: 1, minWidth: 0 },
  studioPhoto: { width: 66, height: 66, objectFit: "cover" },
  name: { fontSize: 22, lineHeight: 1.2, marginBottom: 3 },
  heading: {
    fontSize: 13,
    lineHeight: 1.25,
    borderBottomWidth: 0.7,
    borderBottomColor: "#171717",
    paddingBottom: 3,
    marginTop: 10,
    marginBottom: 5,
  },
  graduateHeading: { borderBottomWidth: 0, paddingBottom: 0 },
  nordicHeading: {
    borderBottomWidth: 0.5,
    paddingBottom: 4,
    marginTop: 17,
    marginBottom: 7,
  },
  executiveHeading: { letterSpacing: 0.25, marginTop: 13 },
  studioHeading: { borderBottomWidth: 0, paddingBottom: 0, marginTop: 14 },
  entry: { marginBottom: 6 },
  nordicEntry: { marginBottom: 8 },
  entryTitle: { fontSize: 12, lineHeight: 1.25 },
  link: { color: "#171717", textDecoration: "underline" },
});

const templateStyles = {
  "ats-classic": {
    header: styles.classicHeader,
    heading: {},
    entry: styles.entry,
  },
  "fresh-graduate": {
    header: styles.graduateHeader,
    heading: styles.graduateHeading,
    entry: styles.entry,
  },
  "minimal-professional": {
    header: styles.nordicHeader,
    heading: styles.nordicHeading,
    entry: styles.nordicEntry,
  },
  executive: {
    header: styles.executiveHeader,
    heading: styles.executiveHeading,
    entry: styles.entry,
  },
  horizon: {
    header: styles.horizonHeader,
    heading: styles.nordicHeading,
    entry: styles.entry,
  },
  studio: {
    header: styles.studioHeader,
    heading: styles.studioHeading,
    entry: styles.entry,
  },
};

type SectionStyles = {
  headingStyle: TextProps["style"];
  entryStyle: ViewProps["style"];
  wordBreaker?: typeof breakLongWord;
};

type Entry = {
  id: string;
  title?: string;
  details?: string;
  body?: string;
  bullets?: string[];
  links?: string[];
};

function joinParts(...parts: (string | undefined)[]) {
  return parts
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(" · ");
}

function period(start?: string, end?: string, current = false) {
  if (current) return start ? `${start} – Sekarang` : "Masih bekerja";
  if (start && end) return `${start} – ${end}`;
  if (start) return `Mulai ${start}`;
  return end ? `Hingga ${end}` : "";
}

function certificationDates(issue?: string, expiration?: string) {
  return joinParts(
    issue && `Terbit ${issue}`,
    expiration && `Berlaku hingga ${expiration}`,
  );
}

function safeLinks(...links: (string | undefined)[]) {
  return links.flatMap((value) => {
    const href = value && safeHttpUrl(value.trim());
    return href ? [href] : [];
  });
}

function DocumentLinks({
  links,
  color,
  wordBreaker = breakLongWord,
}: {
  links: string[];
  color?: string;
  wordBreaker?: typeof breakLongWord;
}) {
  return [...new Set(links)].map((href) => (
    <Text key={href} hyphenationCallback={wordBreaker}>
      <Link src={href} style={color ? [styles.link, { color }] : styles.link}>
        {href}
      </Link>
    </Text>
  ));
}

function DocumentSection({
  heading,
  entries,
  headingStyle,
  entryStyle,
  wordBreaker = breakLongWord,
}: {
  heading: string;
  entries: Entry[];
} & SectionStyles) {
  const filled = entries.filter(
    ({ title, details, body, bullets, links }) =>
      title?.trim() ||
      details?.trim() ||
      body?.trim() ||
      bullets?.some((item) => item.trim()) ||
      links?.length,
  );
  if (filled.length === 0) return null;

  return (
    <>
      <Text style={headingStyle} minPresenceAhead={32}>
        {heading}
      </Text>
      {filled.map(({ id, title, details, body, bullets, links }) => (
        <View key={id} style={entryStyle}>
          {title?.trim() && (
            <Text
              style={styles.entryTitle}
              minPresenceAhead={14}
              hyphenationCallback={wordBreaker}
            >
              {title.trim()}
            </Text>
          )}
          {details?.trim() && (
            <Text hyphenationCallback={wordBreaker}>{details.trim()}</Text>
          )}
          {body?.trim() && (
            <Text hyphenationCallback={wordBreaker}>{body.trim()}</Text>
          )}
          {bullets
            ?.map(
              (item, index) =>
                item.trim() && (
                  <Text key={index} hyphenationCallback={wordBreaker}>
                    • {item.trim()}
                  </Text>
                ),
            )
            .filter(Boolean)}
          {links && <DocumentLinks links={links} wordBreaker={wordBreaker} />}
        </View>
      ))}
    </>
  );
}

function documentSections(
  resume: Resume,
  sectionStyles: SectionStyles,
  options: {
    headerStyle: ViewProps["style"];
    headerColor?: string;
    sidebarStyles?: SectionStyles;
    centerName?: boolean;
    photo?: string;
  },
) {
  const { personal } = resume;
  const contact = joinParts(personal.location, personal.email, personal.phone);
  const urls = safeLinks(
    personal.linkedinUrl,
    personal.githubUrl,
    personal.portfolioUrl,
  );
  const { headerStyle, headerColor, sidebarStyles, centerName, photo } =
    options;
  const wordBreaker = sidebarStyles?.wordBreaker ?? breakLongWord;
  const identity = (
    <>
      {personal.fullName?.trim() && (
        <Text
          style={[
            styles.name,
            sidebarStyles ? styles.horizonName : {},
            centerName ? styles.classicName : {},
          ]}
          hyphenationCallback={sidebarStyles ? breakSidebarName : breakLongName}
        >
          {personal.fullName.trim()}
        </Text>
      )}
      {personal.professionalTitle?.trim() && (
        <Text hyphenationCallback={wordBreaker}>
          {personal.professionalTitle.trim()}
        </Text>
      )}
      {contact && <Text hyphenationCallback={wordBreaker}>{contact}</Text>}
      <DocumentLinks
        links={urls}
        color={headerColor}
        wordBreaker={wordBreaker}
      />
    </>
  );
  return {
    personal:
      personal.fullName?.trim() ||
      personal.professionalTitle?.trim() ||
      contact ||
      photo ||
      urls.length > 0 ? (
        <View style={headerStyle}>
          {photo && sidebarStyles && (
            <PdfImage src={photo} style={styles.horizonPhoto} />
          )}
          {photo && !sidebarStyles ? (
            <View style={styles.studioIdentity}>
              <View style={styles.studioCopy}>{identity}</View>
              <PdfImage src={photo} style={styles.studioPhoto} />
            </View>
          ) : (
            identity
          )}
        </View>
      ) : null,
    summary: (
      <DocumentSection
        {...sectionStyles}
        heading="Ringkasan"
        entries={[{ id: "summary", body: personal.summary }]}
      />
    ),
    experience: (
      <DocumentSection
        {...sectionStyles}
        heading="Pengalaman Kerja"
        entries={resume.experience.map((item) => ({
          id: item.id,
          title: joinParts(item.title, item.company),
          details: joinParts(
            item.employmentType,
            item.location,
            period(item.startDate, item.endDate, item.current),
          ),
          body: item.description,
          bullets: item.achievements,
        }))}
      />
    ),
    education: (
      <DocumentSection
        {...sectionStyles}
        heading="Pendidikan"
        entries={resume.education.map((item) => ({
          id: item.id,
          title: item.institution,
          details: joinParts(
            item.degree,
            item.field,
            period(item.startDate, item.endDate),
            item.gpa?.trim() ? `IPK ${item.gpa.trim()}` : undefined,
          ),
          body: item.description,
        }))}
      />
    ),
    organizations: (
      <DocumentSection
        {...sectionStyles}
        heading="Organisasi"
        entries={resume.organizations.map((item) => ({
          id: item.id,
          title: joinParts(item.name, item.position),
          details: period(item.startDate, item.endDate),
          body: item.responsibilities,
          bullets: item.achievements,
        }))}
      />
    ),
    skills: (
      <DocumentSection
        {...(sidebarStyles ?? sectionStyles)}
        heading="Keterampilan"
        entries={resume.skills.map(({ id, name, category }) => ({
          id,
          body: name?.trim()
            ? joinParts(name, category && skillCategories[category])
            : undefined,
        }))}
      />
    ),
    projects: (
      <DocumentSection
        {...sectionStyles}
        heading="Proyek"
        entries={resume.projects.map((item) => ({
          id: item.id,
          title: item.name,
          details: joinParts(item.role, ...item.technologies),
          body: item.description,
          links: safeLinks(item.url, item.repositoryUrl),
        }))}
      />
    ),
    certifications: (
      <DocumentSection
        {...sectionStyles}
        heading="Sertifikasi"
        entries={resume.certifications.map((item) => ({
          id: item.id,
          title: item.name,
          details: joinParts(
            item.issuer,
            certificationDates(item.issueDate, item.expirationDate),
          ),
          links: safeLinks(item.credentialUrl),
        }))}
      />
    ),
  };
}

export function createTemplateDocument(
  resume: Resume,
  templateId: AvailableTemplateId,
  fontSource = resolveDocumentFont(
    templateId,
    resume.design.preferences[templateId]?.fontFamily,
  ).path,
  photo?: string,
) {
  let fontFamily = fontFamilies.get(fontSource);
  if (!fontFamily) {
    fontFamily = `KarirKu PDF ${fontFamilies.size + 1}`;
    Font.register({ family: fontFamily, src: fontSource });
    fontFamilies.set(fontSource, fontFamily);
  }

  return createResumeDocument(
    resume,
    ({ pageSize, preferences, sections, colors, template }) => {
      const layout = templateStyles[templateId];
      const headerColor =
        templateId === "executive" ? colors.onAccent : undefined;
      const headerStyle: NonNullable<ViewProps["style"]>[] = [layout.header];
      if (headerColor)
        headerStyle.push({
          backgroundColor: colors.accent,
          color: headerColor,
        });
      if (templateId === "studio") {
        headerStyle.push({
          backgroundColor: colors.background,
          borderLeftColor: colors.accent,
        });
      }
      const sectionStyles = {
        headingStyle: [
          styles.heading,
          layout.heading,
          { color: colors.heading, borderBottomColor: colors.accent },
        ],
        entryStyle: layout.entry,
      };
      const sidebar = template.sidebarSections;
      const sidebarStyles = sidebar
        ? {
            ...sectionStyles,
            headingStyle: [
              styles.heading,
              { borderBottomColor: colors.accent },
            ],
            wordBreaker: breakSidebarWord,
          }
        : undefined;
      const content = documentSections(resume, sectionStyles, {
        headerStyle,
        headerColor,
        sidebarStyles,
        centerName: templateId === "ats-classic",
        photo:
          template.supportsPhoto && preferences.photoVisible !== false
            ? photo
            : undefined,
      });
      const renderSections = (ids: readonly SectionId[]) =>
        ids.map((section) => (
          <Fragment key={section}>{content[section]}</Fragment>
        ));
      const showSidebar =
        sidebar &&
        ((sections.includes("personal") && content.personal) ||
          (sections.includes("skills") &&
            resume.skills.some(({ name }) => name?.trim())));

      return (
        <Page
          size={pageSize}
          wrap
          style={[
            styles.page,
            {
              fontFamily,
              fontSize: preferences.fontSize,
              lineHeight: preferences.lineSpacing,
              padding: `${preferences.margins}mm`,
            },
          ]}
        >
          {showSidebar && sidebar ? (
            <View style={styles.horizonRow}>
              <View
                style={[
                  styles.horizonSidebar,
                  { backgroundColor: colors.background },
                ]}
              >
                {renderSections(sections.filter((id) => sidebar.includes(id)))}
              </View>
              <View style={styles.horizonMain}>
                {renderSections(sections.filter((id) => !sidebar.includes(id)))}
              </View>
            </View>
          ) : (
            renderSections(sections)
          )}
        </Page>
      );
    },
    templateId,
  );
}
