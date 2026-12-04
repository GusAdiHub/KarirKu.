import {
  Document,
  Font,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import { breakLongWord } from "../../features/cv/rendering/break-long-word";
import { safeHttpUrl } from "../../lib/safe-http-url";
import type { PrototypeResume } from "./fixtures";

const fontFamily = "Geist Prototype";

const styles = StyleSheet.create({
  page: {
    fontFamily,
    color: "#171717",
    fontSize: 11,
    lineHeight: 1.35,
    padding: "16mm",
  },
  name: { fontSize: 22, marginBottom: 12 },
  heading: { fontSize: 14, marginTop: 14, marginBottom: 6 },
  entry: { marginBottom: 9 },
  entryTitle: { fontSize: 12, marginBottom: 3 },
  link: { color: "#171717", textDecoration: "underline" },
});

export function registerPrototypeFont(source: string) {
  Font.register({ family: fontFamily, src: source });
}

export function PrototypeDocument({ resume }: { resume: PrototypeResume }) {
  return (
    <Document title={resume.name} language="id">
      <Page size="A4" wrap style={styles.page}>
        <Text style={styles.name}>{resume.name}</Text>
        {resume.links?.map(({ label, url }) => {
          const href = safeHttpUrl(url);
          return href ? (
            <Link key={label} src={href} style={styles.link}>
              {label}
            </Link>
          ) : null;
        })}
        {resume.summary && (
          <>
            <Text style={styles.heading} minPresenceAhead={30}>
              Ringkasan
            </Text>
            <Text hyphenationCallback={breakLongWord}>{resume.summary}</Text>
          </>
        )}
        {!!resume.entries?.length && (
          <>
            <Text style={styles.heading} minPresenceAhead={42}>
              Pengalaman
            </Text>
            {resume.entries.map(({ title, description }) => (
              <View key={title} style={styles.entry}>
                <Text style={styles.entryTitle} minPresenceAhead={28}>
                  {title}
                </Text>
                <Text hyphenationCallback={breakLongWord}>{description}</Text>
              </View>
            ))}
          </>
        )}
      </Page>
    </Document>
  );
}
