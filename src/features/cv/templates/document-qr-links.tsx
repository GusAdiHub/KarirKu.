import {
  Link,
  Path,
  Rect,
  StyleSheet,
  Svg,
  Text,
  View,
} from "@react-pdf/renderer";
import qrcode from "qrcode-generator";
import { breakLongWord } from "../rendering/break-long-word";

const quietZone = 4;
const maxMediumBytes = 2331;
const maxQrBytes = 2953;
export const minimumQrLinkHeight = 76;

const styles = StyleSheet.create({
  row: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 4 },
  item: { alignItems: "center" },
  caption: {
    width: "100%",
    color: "#171717",
    fontSize: 9,
    textAlign: "center",
  },
});

function encodeQr(href: string) {
  // URL yang sudah dinormalisasi berisi ASCII karena host dan karakter Unicode dikodekan.
  if (href.length > maxQrBytes) return null;
  const code = qrcode(0, href.length > maxMediumBytes ? "L" : "M");
  code.addData(href, "Byte");
  code.make();

  const count = code.getModuleCount();
  const commands: string[] = [];
  for (let row = 0; row < count; row++) {
    let column = 0;
    while (column < count) {
      if (!code.isDark(row, column)) {
        column++;
        continue;
      }
      const start = column;
      while (column < count && code.isDark(row, column)) column++;
      const width = column - start;
      commands.push(
        `M${start + quietZone} ${row + quietZone}h${width}v1h-${width}z`,
      );
    }
  }
  return { path: commands.join(""), modules: count + 2 * quietZone };
}

export function DocumentQrLinks({
  links,
}: {
  links: { href: string; label: string }[];
}) {
  return (
    <View style={styles.row}>
      {links.map(({ href, label }) => {
        const qr = encodeQr(href);
        if (!qr) {
          return (
            <Text
              key={href}
              style={{ width: "100%" }}
              hyphenationCallback={breakLongWord}
            >
              <Link src={href}>
                {label}: {href}
              </Link>
            </Text>
          );
        }
        const size = Math.max(58, qr.modules * 0.95);
        return (
          <View
            key={href}
            style={[styles.item, { width: Math.max(92, size) }]}
            wrap={false}
          >
            <Svg
              width={size}
              height={size}
              viewBox={`0 0 ${qr.modules} ${qr.modules}`}
            >
              <Rect
                x={0}
                y={0}
                width={qr.modules}
                height={qr.modules}
                fill="#FFFFFF"
              />
              <Path d={qr.path} fill="#000000" />
            </Svg>
            <Text style={styles.caption} hyphenationCallback={breakLongWord}>
              <Link src={href} style={styles.caption}>
                {label}
              </Link>
            </Text>
          </View>
        );
      })}
    </View>
  );
}
