import AppKit
import Foundation
import PDFKit
import Vision

struct Expectations: Decodable {
    struct LeftAlignedName: Decodable {
        let text: String
        let marginMm: Double
    }

    let filename: String
    let minPages: Int
    let centeredName: String?
    let leftAlignedName: LeftAlignedName?
    let firstPageColors: [String: String]?
    let hangingBulletStart: String?
    let samePageText: [String]?
    let firstPageRows: [String]?
    let readingOrder: [String]
    let links: [String]
    let linkLabels: [String: String]?
    let qrCodes: [String]?
    let excludedText: [String]
}

func require(_ condition: @autoclosure () -> Bool, _ message: String) {
    guard condition() else {
        FileHandle.standardError.write(Data("\(message)\n".utf8))
        exit(1)
    }
}

func collapsed(_ text: String) -> String {
    text.precomposedStringWithCanonicalMapping
        .split(whereSeparator: \.isWhitespace)
        .joined(separator: " ")
}

func readQrCodes(on page: PDFPage, bounds: CGRect) throws -> [String] {
    let scale = 4.0
    let width = Int(ceil(bounds.width * scale))
    let height = Int(ceil(bounds.height * scale))
    guard let context = CGContext(
        data: nil, width: width, height: height, bitsPerComponent: 8,
        bytesPerRow: width * 4, space: CGColorSpaceCreateDeviceRGB(),
        bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue
    ) else {
        require(false, "Kanvas untuk memindai QR gagal dibuat.")
        exit(1)
    }
    context.setFillColor(NSColor.white.cgColor)
    context.fill(CGRect(x: 0, y: 0, width: width, height: height))
    context.scaleBy(x: scale, y: scale)
    page.draw(with: .mediaBox, to: context)
    guard let image = context.makeImage() else {
        require(false, "Gambar halaman untuk dipindai gagal dibuat.")
        exit(1)
    }
    let request = VNDetectBarcodesRequest()
    request.symbologies = [.qr]
    try VNImageRequestHandler(cgImage: image).perform([request])
    return (request.results ?? []).compactMap(\.payloadStringValue)
}

guard CommandLine.arguments.count == 3 else {
    FileHandle.standardError.write(Data("Pemakaian: swift scripts/verify-classic-pdf.swift <pdf> <ekspektasi.json>\n".utf8))
    exit(1)
}

let file = URL(fileURLWithPath: CommandLine.arguments[1])
let data = try Data(contentsOf: file)
let expected = try JSONDecoder().decode(
    Expectations.self,
    from: Data(contentsOf: URL(fileURLWithPath: CommandLine.arguments[2]))
)
require(file.lastPathComponent == expected.filename, "Nama berkas PDF berbeda dari yang diharapkan.")
guard let pdf = PDFDocument(data: data) else {
    require(false, "Berkas gagal dibuka sebagai PDF.")
    exit(1)
}

require(pdf.pageCount >= expected.minPages, "Jumlah halaman kurang dari batas sampel.")
require(pdf.allowsCopying, "Dokumen harus mengizinkan teks disalin.")
require(String(decoding: data, as: UTF8.self).contains("/FontFile2"), "Font TrueType tertanam tidak ditemukan.")

var pageTexts: [String] = []
var links: [String] = []
var qrCodes: [String] = []
for index in 0..<pdf.pageCount {
    guard let page = pdf.page(at: index) else {
        require(false, "Halaman \(index + 1) tidak dapat dibuka.")
        exit(1)
    }
    let bounds = page.bounds(for: .mediaBox)
    require(abs(bounds.width - 595.28) < 0.25 && abs(bounds.height - 841.89) < 0.25, "Halaman \(index + 1) tidak berukuran A4.")
    require(page.rotation == 0, "Halaman \(index + 1) memiliki rotasi yang tidak diharapkan.")
    let text = page.selection(for: bounds)?.string ?? ""
    require(!collapsed(text).isEmpty, "Teks di halaman \(index + 1) tidak bisa diseleksi.")
    pageTexts.append(text)
    if expected.qrCodes != nil {
        qrCodes += try readQrCodes(on: page, bounds: bounds)
    }

    for annotation in page.annotations where annotation.type == "Link" || annotation.action is PDFActionURL {
        guard
            let url = (annotation.action as? PDFActionURL)?.url ?? annotation.url,
            let scheme = url.scheme?.lowercased(),
            ["https", "http"].contains(scheme),
            url.host != nil,
            url.user == nil,
            url.password == nil
        else {
            require(false, "Halaman \(index + 1) memuat anotasi tautan yang tidak diizinkan.")
            exit(1)
        }
        links.append(url.absoluteString)
        if let expectedLabel = expected.linkLabels?[url.absoluteString] {
            let actual = collapsed(page.selection(for: annotation.bounds)?.string ?? "")
            require(actual == expectedLabel, "Label anotasi tautan berbeda dari ekspektasi.")
        }
    }

    if index == 0, let name = expected.centeredName {
        let range = ((page.string ?? "") as NSString).range(of: name)
        require(range.location != NSNotFound, "Nama tidak ditemukan pada halaman pertama.")
        guard let nameBounds = page.selection(for: range)?.bounds(for: page) else {
            require(false, "Posisi nama pada halaman pertama tidak dapat diperiksa.")
            exit(1)
        }
        require(abs(nameBounds.midX - bounds.midX) < 3, "Nama tidak terpusat pada halaman pertama.")
    }

    if index == 0, let name = expected.leftAlignedName {
        let range = ((page.string ?? "") as NSString).range(of: name.text)
        require(range.location != NSNotFound, "Nama tidak ditemukan pada halaman pertama.")
        guard let nameBounds = page.selection(for: range)?.bounds(for: page) else {
            require(false, "Posisi nama pada halaman pertama tidak dapat diperiksa.")
            exit(1)
        }
        let expectedX = bounds.minX + name.marginMm * 72 / 25.4
        require(abs(nameBounds.minX - expectedX) < 3, "Nama tidak rata kiri pada margin yang diharapkan.")
    }

    if index == 0, let colors = expected.firstPageColors {
        guard let text = page.attributedString else {
            require(false, "Atribut teks halaman pertama tidak dapat dibaca.")
            exit(1)
        }
        for (marker, expectedHex) in colors {
            let range = (text.string as NSString).range(of: marker)
            require(range.location != NSNotFound, "Penanda warna tidak ditemukan pada halaman pertama.")
            guard let color = (text.attribute(.foregroundColor, at: range.location, effectiveRange: nil) as? NSColor)?.usingColorSpace(.sRGB) else {
                require(false, "Warna teks halaman pertama tidak dapat diperiksa.")
                exit(1)
            }
            let channels = [color.redComponent, color.greenComponent, color.blueComponent].map { Int(($0 * 255).rounded()) }
            let actualHex = String(format: "#%02X%02X%02X", channels[0], channels[1], channels[2])
            require(actualHex == expectedHex, "Warna penanda \(marker) berbeda dari ekspektasi.")
        }
    }
}

require(links.sorted() == expected.links.sorted(), "Jumlah atau tujuan anotasi tautan berbeda dari ekspektasi.")
if let expectedQrCodes = expected.qrCodes {
    require(qrCodes.sorted() == expectedQrCodes.sorted(), "Kode QR tidak terbaca atau tujuannya berbeda dari ekspektasi.")
}
if let markers = expected.firstPageRows, let page = pdf.page(at: 0) {
    var previousY = page.bounds(for: .mediaBox).maxY
    for marker in markers {
        guard let match = pdf.findString(marker, withOptions: []).first(where: { $0.pages.contains(page) }) else {
            require(false, "Baris konteks tidak ditemukan di halaman pertama.")
            exit(1)
        }
        let y = match.bounds(for: page).minY
        require(y < previousY - 2, "Konteks entri harus muncul pada baris terpisah dan berurutan.")
        previousY = y
    }
}
if let markers = expected.samePageText {
    require(
        pageTexts.map(collapsed).contains { page in markers.allSatisfy { page.contains(collapsed($0)) } },
        "Penanda yang terkait harus ada di halaman yang sama."
    )
}
if let start = expected.hangingBulletStart {
    guard let match = pdf.findString(start, withOptions: []).first,
          let page = match.pages.first else {
        require(false, "Awal poin tidak ditemukan.")
        exit(1)
    }
    let firstLine = match.bounds(for: page)
    let bounds = page.bounds(for: .mediaBox)
    let column = CGRect(x: firstLine.minX - 1, y: 0, width: bounds.maxX - firstLine.minX + 1, height: bounds.height)
    let lines = page.selection(for: column)?.selectionsByLine() ?? []
    guard let index = lines.firstIndex(where: { $0.string?.contains(start) == true }),
          index + 1 < lines.count else {
        require(false, "Baris lanjutan poin tidak ditemukan.")
        exit(1)
    }
    let continuation = lines[index + 1].bounds(for: page)
    require(continuation.minY < firstLine.minY && continuation.minX >= firstLine.minX + 6, "Baris lanjutan poin harus menjorok setelah simbol bullet.")
}
let text = collapsed(pageTexts.joined(separator: "\n"))
var remaining = text[...]
for (index, item) in expected.readingOrder.enumerated() {
    guard let range = remaining.range(of: collapsed(item)) else {
        require(false, "Penanda teks ke-\(index + 1) hilang atau urutannya berubah.")
        exit(1)
    }
    remaining = remaining[range.upperBound...]
}
for item in expected.excludedText {
    require(!text.contains(collapsed(item)), "PDF memuat teks yang seharusnya tidak ditampilkan.")
}

let alignment = expected.centeredName != nil ? ", nama terpusat" : expected.leftAlignedName != nil ? ", nama rata kiri" : ""
let colors = expected.firstPageColors.map { ", \($0.count) warna teks cocok" } ?? ""
let qr = expected.qrCodes.map { ", \($0.count) QR terbaca" } ?? ""
print("PDFKit lulus: \(pdf.pageCount) halaman A4, \(expected.readingOrder.count) penanda teks berurutan, \(links.count) anotasi aman\(alignment)\(colors)\(qr), font tertanam.")
