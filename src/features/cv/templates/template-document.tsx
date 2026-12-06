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
import { isInternship, type Resume } from "../model/resume";
import { breakLongWord, createWordBreaker } from "../rendering/break-long-word";
import { createResumeDocument } from "../rendering/resume-document";
import { resolveDocumentFont } from "./document-fonts";
import { DocumentQrLinks, minimumQrLinkHeight } from "./document-qr-links";
import type { AvailableTemplateId } from "./registry";

// Nama 22 pt memerlukan pilihan pemenggalan yang lebih rapat.
const breakLongName = createWordBreaker(12);
const breakSidebarWord = createWordBreaker(7);
const breakSidebarName = createWordBreaker(5);
const sidebarWidth = 32;
const sidebarPadding = 11;
const entryTitleSize = 12;
const linkedEntryOrphans = 3;
const linkedEntryContextLines = 2;
const galleryProjectVerticalPadding = 6;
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
    width: `${sidebarWidth}%`,
    // Kolom utama menetapkan offsetnya sendiri saat sidebar habis di halaman awal.
    marginRight: `-${sidebarWidth}%`,
    paddingHorizontal: sidebarPadding,
    paddingVertical: 11,
    color: "#171717",
  },
  horizonMain: { width: "100%", paddingLeft: "36%" },
  sidebarBackdrop: { position: "absolute" },
  horizonName: { fontSize: 17 },
  horizonPhoto: { width: 58, height: 58, objectFit: "cover", marginBottom: 9 },
  harborHeader: { marginBottom: 10 },
  harborName: { fontSize: 30, lineHeight: 1.08, marginBottom: 6 },
  harborMarker: {
    width: 29,
    height: 4,
    backgroundColor: "#27988D",
    marginBottom: 11,
  },
  harborPhoto: { width: 88, height: 88, borderRadius: 19 },
  harborPortrait: { alignSelf: "center", marginBottom: 8 },
  harborHeading: { borderBottomWidth: 0, letterSpacing: 0.45, marginTop: 14 },
  harborSidebarHeading: {
    borderBottomWidth: 0.6,
    fontSize: 12,
    letterSpacing: 0.2,
  },
  harborExperience: {
    borderLeftWidth: 2,
    borderLeftColor: "#27988D",
    paddingLeft: 8,
  },
  metroHeader: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
    borderBottomWidth: 3,
  },
  metroHeading: { marginTop: 12, letterSpacing: 0.6 },
  studioHeader: {
    marginRight: "7%",
    marginBottom: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderLeftWidth: 9,
  },
  studioPhoto: { width: 72, height: 72, borderRadius: 3 },
  studioName: { fontSize: 26 },
  studioProfessionalTitle: { fontSize: 12, marginBottom: 3 },
  studioProfileLinks: { marginTop: 6 },
  studioProfileLinksHeading: {
    fontSize: 10,
    color: "#4F4A47",
    marginBottom: 1,
  },
  popHeader: {
    marginBottom: 13,
    paddingHorizontal: 19,
    paddingVertical: 17,
    borderRadius: 12,
  },
  popName: { fontSize: 30 },
  popPhoto: { width: 80, height: 80, borderRadius: 40 },
  popHeading: {
    alignSelf: "flex-start",
    borderBottomWidth: 0,
    borderRadius: 9,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  collageHeader: {
    marginLeft: "7%",
    marginBottom: 16,
    paddingHorizontal: 17,
    paddingVertical: 17,
    borderTopWidth: 5,
  },
  collagePhoto: { width: 79, height: 88, borderRadius: 9 },
  collageHeading: {
    borderBottomWidth: 0,
    borderLeftWidth: 3,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  galleryHeader: {
    marginBottom: 15,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 4,
  },
  galleryName: { fontSize: 25 },
  galleryPhoto: { width: 97, height: 108, borderRadius: 3 },
  galleryHeading: { borderBottomWidth: 1.3, letterSpacing: 0.45 },
  galleryProject: {
    paddingHorizontal: 9,
    paddingVertical: galleryProjectVerticalPadding,
    backgroundColor: "#F1F6FC",
  },
  identityWithPhoto: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 13,
  },
  identityCopy: { flex: 1, minWidth: 0 },
  framedPhoto: { padding: 4 },
  photo: { objectFit: "cover" },
  swatches: { flexDirection: "row", height: 5, marginTop: 11 },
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
  studioHeading: {
    fontSize: 14,
    borderBottomWidth: 0.55,
    paddingBottom: 2,
    marginTop: 10,
    marginBottom: 4,
    letterSpacing: 0.25,
  },
  entry: { marginBottom: 6 },
  nordicEntry: { marginBottom: 8 },
  entryTitle: { fontSize: entryTitleSize, lineHeight: 1.25 },
  studioEntryTitle: { fontSize: 13.5, lineHeight: 1.2 },
  bullet: { paddingLeft: 10, textIndent: -10 },
  link: { color: "#171717", textDecoration: "underline" },
});

type TemplateStyle = {
  header: NonNullable<ViewProps["style"]>;
  heading: NonNullable<TextProps["style"]>;
  entry: NonNullable<ViewProps["style"]>;
  headerFill?: "accent" | "soft";
  name?: TextProps["style"];
  photo?: NonNullable<ViewProps["style"]>;
  photoFrame?: string;
  photoFirst?: boolean;
  swatches?: readonly string[];
  headingBackground?: string;
  projectEntry?: NonNullable<ViewProps["style"]>;
  experienceEntry?: NonNullable<ViewProps["style"]>;
  separateEntryDetails?: boolean;
  labelLinks?: boolean;
};

const templateStyles: Record<AvailableTemplateId, TemplateStyle> = {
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
    headerFill: "accent",
    heading: styles.executiveHeading,
    entry: styles.entry,
  },
  horizon: {
    header: styles.horizonHeader,
    heading: styles.nordicHeading,
    entry: styles.entry,
  },
  metro: {
    header: styles.metroHeader,
    headerFill: "soft",
    heading: styles.metroHeading,
    entry: styles.entry,
  },
  harbor: {
    header: styles.harborHeader,
    heading: styles.harborHeading,
    entry: styles.nordicEntry,
    name: styles.harborName,
    photo: styles.harborPhoto,
    experienceEntry: styles.harborExperience,
  },
  studio: {
    header: styles.studioHeader,
    headerFill: "soft",
    heading: styles.studioHeading,
    entry: styles.entry,
    name: styles.studioName,
    separateEntryDetails: true,
    labelLinks: true,
    photo: styles.studioPhoto,
    photoFrame: "#F5CC78",
    swatches: ["#E88F86", "#F5CC78"],
  },
  pop: {
    header: styles.popHeader,
    headerFill: "accent",
    heading: styles.popHeading,
    entry: styles.entry,
    name: styles.popName,
    photo: styles.popPhoto,
    headingBackground: "#FFF0A5",
    swatches: ["#FFE37B", "#9CF0D5", "#F6ABD0"],
  },
  collage: {
    header: styles.collageHeader,
    headerFill: "soft",
    heading: styles.collageHeading,
    entry: styles.nordicEntry,
    photo: styles.collagePhoto,
    photoFrame: "#C2E9DA",
    swatches: ["#C2E9DA", "#FFD1B9"],
    headingBackground: "#EEE5FF",
  },
  gallery: {
    header: styles.galleryHeader,
    headerFill: "soft",
    heading: styles.galleryHeading,
    entry: styles.nordicEntry,
    name: styles.galleryName,
    photo: styles.galleryPhoto,
    photoFrame: "#FFD2B7",
    photoFirst: true,
    swatches: ["#FFD2B7", "#B9D9F5"],
    projectEntry: styles.galleryProject,
  },
};

type SectionStyles = {
  headingStyle: TextProps["style"];
  entryStyle: ViewProps["style"];
  entryLineHeight: number;
  titleStyle: TextProps["style"];
  detailStyle?: TextProps["style"];
  inlineLinks?: boolean;
  printLinks?: boolean;
  wordBreaker?: typeof breakLongWord;
  titleWordBreaker?: typeof breakLongWord;
};

type Entry = {
  id: string;
  title?: string;
  subtitle?: string;
  details?: string;
  body?: string;
  bullets?: string[];
  links?: PdfLink[];
};

type PdfLink = { href: string; label: string };

function joinParts(...parts: (string | undefined)[]) {
  return parts
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(" · ");
}

function period(
  start?: string,
  end?: string,
  currentLabel?: string,
  currentEnd = "Sekarang",
) {
  if (currentLabel) return start ? `${start} – ${currentEnd}` : currentLabel;
  if (start && end) return `${start} – ${end}`;
  if (start) return `Mulai ${start}`;
  return end ? `Hingga ${end}` : "";
}

const indonesianMonths = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

function formatDocumentDate(date?: string) {
  if (!date) return date;
  const [year, month, day] = date.split("-");
  return month
    ? [day, indonesianMonths[Number(month) - 1], year].filter(Boolean).join(" ")
    : year;
}

function certificationDates(issue?: string, expiration?: string) {
  return joinParts(
    issue && `Terbit ${issue}`,
    expiration && `Berlaku hingga ${expiration}`,
  );
}

function safeLinks(...links: [value: string | undefined, label?: string][]) {
  const result = new Map<string, string>();
  for (const [value, label] of links) {
    const href = value && safeHttpUrl(value.trim());
    if (href && !result.has(href)) {
      result.set(href, label ?? href);
    }
  }
  return [...result].map(([href, label]) => ({ href, label }));
}

function InlineDocumentLinks({ links }: { links: PdfLink[] }) {
  return links.map(({ href, label }, index) => (
    <Fragment key={href}>
      {index > 0 && " · "}
      <Link src={href} style={styles.link}>
        {label}
      </Link>
    </Fragment>
  ));
}

function DocumentLinks({
  links,
  color,
  wordBreaker = breakLongWord,
}: {
  links: PdfLink[];
  color?: string;
  wordBreaker?: typeof breakLongWord;
}) {
  return links.map(({ href, label }) => (
    <Text key={href} hyphenationCallback={wordBreaker}>
      <Link src={href} style={color ? [styles.link, { color }] : styles.link}>
        {label}
      </Link>
    </Text>
  ));
}

function LinkedEntryText({
  title,
  subtitle,
  details,
  body,
  links,
  wordBreaker,
  titleStyle,
  detailStyle,
  inlineLinks,
}: Pick<Entry, "title" | "subtitle" | "details" | "body"> & {
  links: PdfLink[];
  wordBreaker: typeof breakLongWord;
} & Pick<SectionStyles, "titleStyle" | "detailStyle" | "inlineLinks">) {
  // Sisakan teks konteks bersama tautan saat entri berlanjut ke halaman lain.
  return (
    <Text
      hyphenationCallback={wordBreaker}
      orphans={linkedEntryOrphans}
      widows={(inlineLinks ? 1 : links.length) + linkedEntryContextLines}
    >
      {title?.trim() && (
        <Text style={titleStyle}>
          {title.trim()}
          {"\n"}
        </Text>
      )}
      {subtitle?.trim() && `${subtitle.trim()}\n`}
      {details?.trim() && (
        <Text style={detailStyle}>
          {details.trim()}
          {"\n"}
        </Text>
      )}
      {body?.trim() && `${body.trim()}\n`}
      {inlineLinks ? (
        <InlineDocumentLinks links={links} />
      ) : (
        links.map(({ href, label }, index) => (
          <Fragment key={href}>
            {index > 0 && "\n"}
            <Link src={href} style={styles.link}>
              {label}
            </Link>
          </Fragment>
        ))
      )}
    </Text>
  );
}

function DocumentSection({
  heading,
  entries,
  headingStyle,
  entryStyle,
  entryLineHeight,
  titleStyle,
  detailStyle,
  inlineLinks,
  printLinks,
  entryVerticalPadding = 0,
  wordBreaker = breakLongWord,
  titleWordBreaker = wordBreaker,
}: {
  heading: string;
  entries: Entry[];
  entryVerticalPadding?: number;
} & SectionStyles) {
  const filled = entries.filter(
    ({ title, subtitle, details, body, bullets, links }) =>
      title?.trim() ||
      subtitle?.trim() ||
      details?.trim() ||
      body?.trim() ||
      bullets?.some((item) => item.trim()) ||
      links?.length,
  );
  const first = filled[0];
  if (!first) return null;
  // Sisakan ruang untuk blok awal dengan judul entri dan baris konteks tautan.
  let headingPresence = 32;
  if (first.links?.length && !first.bullets?.length) {
    headingPresence = printLinks
      ? minimumQrLinkHeight + 2 * entryLineHeight
      : (linkedEntryOrphans +
          (inlineLinks ? 1 : first.links.length) +
          linkedEntryContextLines) *
        entryLineHeight;
    headingPresence += entryVerticalPadding;
  }

  const sectionHeading = (
    <Text style={headingStyle} minPresenceAhead={headingPresence}>
      {heading}
    </Text>
  );

  function renderEntry(
    { id, title, subtitle, details, body, bullets, links }: Entry,
    index: number,
  ) {
    if (links?.length && !bullets?.length && !printLinks) {
      return (
        <View key={id} style={entryStyle}>
          <LinkedEntryText
            title={title}
            subtitle={subtitle}
            details={details}
            body={body}
            links={links}
            wordBreaker={wordBreaker}
            titleStyle={titleStyle}
            detailStyle={detailStyle}
            inlineLinks={inlineLinks}
          />
        </View>
      );
    }

    const context = [title, subtitle, details, body].filter(Boolean).join("\n");
    // Pertahankan judul dan QR pada halaman yang sama untuk entri ringkas.
    const keepTogether =
      printLinks &&
      links?.length &&
      !bullets?.length &&
      context.length <= 240 &&
      context.split("\n").length <= 5 &&
      links.every(({ href }) => href.length <= 500);
    return (
      <View key={id} style={entryStyle} wrap={!keepTogether}>
        {index === 0 && printLinks && sectionHeading}
        {title?.trim() && (
          <Text
            style={titleStyle}
            minPresenceAhead={14}
            hyphenationCallback={titleWordBreaker}
          >
            {title.trim()}
          </Text>
        )}
        {subtitle?.trim() && (
          <Text minPresenceAhead={14} hyphenationCallback={wordBreaker}>
            {subtitle.trim()}
          </Text>
        )}
        {details?.trim() && (
          <Text style={detailStyle} hyphenationCallback={wordBreaker}>
            {details.trim()}
          </Text>
        )}
        {body?.trim() && (
          <Text hyphenationCallback={wordBreaker}>{body.trim()}</Text>
        )}
        {bullets
          ?.map(
            (item, index) =>
              item.trim() && (
                <Text
                  key={index}
                  style={styles.bullet}
                  hyphenationCallback={wordBreaker}
                >
                  • {item.trim()}
                </Text>
              ),
          )
          .filter(Boolean)}
        {links &&
          (printLinks ? (
            <DocumentQrLinks links={links} />
          ) : (
            <DocumentLinks links={links} wordBreaker={wordBreaker} />
          ))}
      </View>
    );
  }

  return (
    <>
      {!printLinks && sectionHeading}
      {filled.map(renderEntry)}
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
    sidebarColor?: string;
    centerName?: boolean;
    photo?: string;
    layout: TemplateStyle;
    accent: string;
  },
) {
  const { personal } = resume;
  const contact = joinParts(personal.location, personal.email, personal.phone);
  const {
    headerStyle,
    headerColor,
    sidebarStyles,
    sidebarColor,
    centerName,
    photo,
    layout,
    accent,
  } = options;
  const splitIdentity = sidebarColor !== undefined;
  const { separateEntryDetails, labelLinks } = layout;
  const { printLinks } = sectionStyles;
  const profileUrl = safeHttpUrl(personal.githubUrl?.trim() ?? "");
  const profileLabel =
    profileUrl && /^(?:www\.)?github\.com$/.test(new URL(profileUrl).hostname)
      ? "GitHub"
      : "Tautan tambahan";
  const urls = safeLinks(
    [personal.linkedinUrl, labelLinks ? "LinkedIn" : undefined],
    [profileUrl ?? undefined, labelLinks ? profileLabel : undefined],
    [personal.portfolioUrl, labelLinks ? "Portofolio" : undefined],
  );
  const formatDate = (date?: string) =>
    separateEntryDetails ? formatDocumentDate(date) : date;
  const wordBreaker = sidebarStyles?.wordBreaker ?? breakLongWord;
  const workEntries: Entry[] = [];
  const internshipEntries: Entry[] = [];
  for (const item of resume.experience) {
    const internship = isInternship(item.employmentType);
    const entries = internship ? internshipEntries : workEntries;
    const date = internship ? formatDocumentDate : formatDate;
    const dates = period(
      date(item.startDate),
      date(item.endDate),
      item.current
        ? internship
          ? "Masih magang"
          : "Masih bekerja"
        : undefined,
      internship ? "sekarang" : undefined,
    );
    const employmentType = internship ? undefined : item.employmentType;
    entries.push({
      id: item.id,
      title: separateEntryDetails
        ? item.title?.trim() || item.company
        : joinParts(item.title, item.company),
      subtitle:
        separateEntryDetails && item.title?.trim() ? item.company : undefined,
      details: separateEntryDetails
        ? joinParts(dates, item.location, employmentType)
        : joinParts(employmentType, item.location, dates),
      body: item.description,
      bullets: item.achievements,
    });
  }
  const experienceEntryStyle = layout.experienceEntry
    ? [layout.entry, layout.experienceEntry]
    : sectionStyles.entryStyle;
  const identity = (
    <>
      {personal.fullName?.trim() && (
        <Text
          style={[
            styles.name,
            sidebarStyles && !splitIdentity ? styles.horizonName : {},
            centerName ? styles.classicName : {},
            layout.name ?? {},
          ]}
          hyphenationCallback={
            sidebarStyles && !splitIdentity ? breakSidebarName : breakLongName
          }
        >
          {personal.fullName.trim()}
        </Text>
      )}
      {personal.professionalTitle?.trim() && (
        <Text
          style={
            separateEntryDetails ? styles.studioProfessionalTitle : undefined
          }
          hyphenationCallback={splitIdentity ? breakLongWord : wordBreaker}
        >
          {personal.professionalTitle.trim()}
        </Text>
      )}
    </>
  );
  const contacts = (
    <>
      {splitIdentity
        ? [personal.email, personal.phone, personal.location].map(
            (item, index) =>
              item?.trim() && (
                <Text key={index} hyphenationCallback={wordBreaker}>
                  {item.trim()}
                </Text>
              ),
          )
        : contact && <Text hyphenationCallback={wordBreaker}>{contact}</Text>}
      {urls.length > 0 &&
        (labelLinks ? (
          <View style={styles.studioProfileLinks} wrap={printLinks}>
            <Text
              style={styles.studioProfileLinksHeading}
              minPresenceAhead={printLinks ? minimumQrLinkHeight : 18}
            >
              Tautan profil
            </Text>
            {printLinks ? (
              <DocumentQrLinks links={urls} />
            ) : (
              <Text hyphenationCallback={wordBreaker}>
                <InlineDocumentLinks links={urls} />
              </Text>
            )}
          </View>
        ) : (
          <DocumentLinks
            links={urls}
            color={sidebarColor ?? headerColor}
            wordBreaker={wordBreaker}
          />
        ))}
    </>
  );
  const fullIdentity = (
    <>
      {identity}
      {contacts}
    </>
  );
  const portrait = photo && layout.photo && (
    <View
      style={
        layout.photoFrame
          ? [styles.framedPhoto, { backgroundColor: layout.photoFrame }]
          : {}
      }
    >
      <PdfImage src={photo} style={[styles.photo, layout.photo]} />
    </View>
  );
  return {
    mainIdentity:
      splitIdentity &&
      (personal.fullName?.trim() || personal.professionalTitle?.trim()) ? (
        <View style={headerStyle}>
          <View style={styles.harborMarker} />
          {identity}
        </View>
      ) : null,
    personal: splitIdentity ? (
      portrait || contact || urls.length > 0 ? (
        <View style={headerStyle}>
          {portrait && (
            <View style={styles.harborPortrait} wrap={false}>
              {portrait}
            </View>
          )}
          {(contact || urls.length > 0) && (
            <>
              <Text style={sidebarStyles?.headingStyle} minPresenceAhead={24}>
                Kontak
              </Text>
              {contacts}
            </>
          )}
        </View>
      ) : null
    ) : personal.fullName?.trim() ||
      personal.professionalTitle?.trim() ||
      contact ||
      photo ||
      urls.length > 0 ? (
      <View style={headerStyle}>
        {photo && sidebarStyles && (
          <PdfImage src={photo} style={styles.horizonPhoto} />
        )}
        {portrait ? (
          <View style={styles.identityWithPhoto}>
            {layout.photoFirst && portrait}
            <View style={styles.identityCopy}>{fullIdentity}</View>
            {!layout.photoFirst && portrait}
          </View>
        ) : (
          fullIdentity
        )}
        {layout.swatches && (
          <View style={styles.swatches} wrap={false}>
            {[accent, ...layout.swatches].map((color, index) => (
              <View
                key={index}
                style={{
                  flexGrow: index === 0 ? 3 : 1,
                  backgroundColor: color,
                }}
              />
            ))}
          </View>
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
      <>
        <DocumentSection
          {...sectionStyles}
          entryStyle={experienceEntryStyle}
          heading="Pengalaman Kerja"
          entries={workEntries}
        />
        <DocumentSection
          {...sectionStyles}
          entryStyle={experienceEntryStyle}
          heading="Pengalaman Magang"
          entries={internshipEntries}
        />
      </>
    ),
    education: (
      <DocumentSection
        {...(splitIdentity ? (sidebarStyles ?? sectionStyles) : sectionStyles)}
        heading="Pendidikan"
        entries={resume.education.map((item) => {
          const program = joinParts(item.degree, item.field);
          return {
            id: item.id,
            title: item.institution,
            subtitle: separateEntryDetails ? program : undefined,
            details: joinParts(
              separateEntryDetails ? undefined : program,
              period(
                formatDate(item.startDate),
                formatDate(item.endDate),
                item.current ? "Masih menempuh pendidikan" : undefined,
              ),
              item.gpa?.trim() ? `IPK ${item.gpa.trim()}` : undefined,
            ),
            body: item.description,
          };
        })}
      />
    ),
    organizations: (
      <DocumentSection
        {...sectionStyles}
        heading="Organisasi"
        entries={resume.organizations.map((item) => ({
          id: item.id,
          title: separateEntryDetails
            ? item.name?.trim() || item.position
            : joinParts(item.name, item.position),
          subtitle:
            separateEntryDetails && item.name?.trim()
              ? item.position
              : undefined,
          details: period(formatDate(item.startDate), formatDate(item.endDate)),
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
        entryStyle={
          layout.projectEntry
            ? [layout.entry, layout.projectEntry]
            : sectionStyles.entryStyle
        }
        heading="Proyek"
        entryVerticalPadding={
          layout.projectEntry ? 2 * galleryProjectVerticalPadding : 0
        }
        entries={resume.projects.map((item) => ({
          id: item.id,
          title: item.name,
          details: joinParts(item.role, ...item.technologies),
          body: item.description,
          links: safeLinks(
            [
              item.url,
              labelLinks
                ? printLinks
                  ? "Tautan proyek"
                  : "Lihat proyek"
                : undefined,
            ],
            [item.repositoryUrl, labelLinks ? "Tautan pendukung" : undefined],
          ),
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
          subtitle: separateEntryDetails ? item.issuer : undefined,
          details: joinParts(
            separateEntryDetails ? undefined : item.issuer,
            certificationDates(
              formatDate(item.issueDate),
              formatDate(item.expirationDate),
            ),
          ),
          links: safeLinks([
            item.credentialUrl,
            labelLinks ? "Lihat kredensial" : undefined,
          ]),
        }))}
      />
    ),
  };
}

function createSidebarWordBreaker(
  fontFamily: string,
  fontSize: number,
  width: number,
): typeof breakLongWord {
  const source = Font.getFont({ fontFamily });
  return (word) => {
    const breaks = breakSidebarWord(word);
    const font = source.data;
    if (breaks.length === 1 || !font) return breaks;
    // Pertahankan kata utuh jika kata tersebut dapat mengisi satu baris sendiri.
    const wordWidth =
      (font.layout(word).advanceWidth / font.unitsPerEm) * fontSize;
    return wordWidth <= width ? [word] : breaks;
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
    ({ pageSize, paperWidthMm, preferences, sections, colors, template }) => {
      const layout = templateStyles[templateId];
      const headerColor =
        layout.headerFill === "accent" ? colors.onAccent : undefined;
      const headerStyle: NonNullable<ViewProps["style"]>[] = [layout.header];
      if (headerColor)
        headerStyle.push({
          backgroundColor: colors.accent,
          color: headerColor,
        });
      if (layout.headerFill === "soft") {
        headerStyle.push({
          backgroundColor: colors.background,
          borderColor: colors.accent,
        });
      }
      const titleStyle = layout.separateEntryDetails
        ? styles.studioEntryTitle
        : styles.entryTitle;
      const sectionStyles = {
        headingStyle: [
          styles.heading,
          layout.heading,
          {
            color: layout.headingBackground ? "#171717" : colors.heading,
            backgroundColor: layout.headingBackground,
            borderColor: colors.accent,
          },
        ],
        entryStyle: layout.entry,
        titleStyle,
        inlineLinks: layout.labelLinks && preferences.pdfVersion !== "print",
        printLinks: layout.labelLinks && preferences.pdfVersion === "print",
        detailStyle: layout.separateEntryDetails
          ? {
              color: "#4F4A47",
              fontSize: Math.max(10, preferences.fontSize - 1),
            }
          : undefined,
        entryLineHeight: Math.max(
          titleStyle.fontSize * titleStyle.lineHeight,
          preferences.fontSize * preferences.lineSpacing,
        ),
      };
      const sidebar = template.sidebarSections;
      const sidebarColor =
        templateId === "harbor" ? colors.onAccent : undefined;
      const sidebarWidthMm =
        ((paperWidthMm - 2 * preferences.margins) * sidebarWidth) / 100;
      const sidebarTextWidth =
        (sidebarWidthMm * 72) / 25.4 - 2 * sidebarPadding;
      const sidebarStyles = sidebar
        ? {
            ...sectionStyles,
            headingStyle: [
              styles.heading,
              ...(sidebarColor
                ? [
                    styles.harborSidebarHeading,
                    { color: sidebarColor, borderBottomColor: sidebarColor },
                  ]
                : [{ borderBottomColor: colors.accent }]),
            ],
            wordBreaker: createSidebarWordBreaker(
              fontFamily,
              preferences.fontSize,
              sidebarTextWidth,
            ),
            titleWordBreaker: createSidebarWordBreaker(
              fontFamily,
              entryTitleSize,
              sidebarTextWidth,
            ),
          }
        : undefined;
      const content = documentSections(resume, sectionStyles, {
        headerStyle,
        headerColor,
        sidebarStyles,
        sidebarColor,
        layout,
        accent: colors.accent,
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
            resume.skills.some(({ name }) => name?.trim())) ||
          (sidebarColor &&
            sections.includes("education") &&
            resume.education.some(
              ({
                institution,
                degree,
                field,
                startDate,
                endDate,
                current,
                gpa,
                description,
              }) =>
                institution?.trim() ||
                degree?.trim() ||
                field?.trim() ||
                startDate ||
                endDate ||
                current ||
                gpa?.trim() ||
                description?.trim(),
            )));
      const mainIdentity =
        sections.includes("personal") && content.mainIdentity;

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
          {showSidebar && sidebarColor && (
            <View
              fixed
              style={[
                styles.sidebarBackdrop,
                {
                  top: `${preferences.margins}mm`,
                  left: `${preferences.margins}mm`,
                  bottom: `${preferences.margins}mm`,
                  width: `${sidebarWidthMm}mm`,
                  backgroundColor: colors.accent,
                },
              ]}
            />
          )}
          {showSidebar && sidebar ? (
            <View style={styles.horizonRow}>
              <View
                style={[
                  styles.horizonSidebar,
                  sidebarColor
                    ? { color: sidebarColor }
                    : { backgroundColor: colors.background },
                ]}
              >
                {renderSections(sections.filter((id) => sidebar.includes(id)))}
              </View>
              <View style={styles.horizonMain}>
                {mainIdentity}
                {renderSections(sections.filter((id) => !sidebar.includes(id)))}
              </View>
            </View>
          ) : (
            <>
              {mainIdentity}
              {renderSections(sections)}
            </>
          )}
        </Page>
      );
    },
    templateId,
  );
}
