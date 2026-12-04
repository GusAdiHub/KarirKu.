import Foundation
import PDFKit

func require(_ condition: @autoclosure () -> Bool, _ message: String) {
    guard condition() else {
        FileHandle.standardError.write(Data("\(message)\n".utf8))
        exit(1)
    }
}

guard CommandLine.arguments.count == 2 else {
    FileHandle.standardError.write(Data("Pemakaian: swift scripts/verify-pdf-prototype.swift <pdf-multihalaman>\n".utf8))
    exit(1)
}

let url = URL(fileURLWithPath: CommandLine.arguments[1])
let data = try Data(contentsOf: url)
guard let pdf = PDFDocument(data: data) else {
    require(false, "Dokumen gagal dibuka sebagai PDF.")
    exit(1)
}

require(pdf.pageCount > 1, "Dokumen harus terdiri dari beberapa halaman.")
require(pdf.allowsCopying, "Izin PDF harus memperbolehkan penyalinan teks.")
require(String(decoding: data, as: UTF8.self).contains("/FontFile2"), "Font TrueType tertanam tidak ditemukan.")

var pages = [String]()
var links = [String]()
for index in 0..<pdf.pageCount {
    guard let page = pdf.page(at: index) else {
        require(false, "Halaman \(index + 1) tidak dapat dibaca.")
        exit(1)
    }
    let bounds = page.bounds(for: .mediaBox)
    require(abs(bounds.width - 595.28) < 0.25 && abs(bounds.height - 841.89) < 0.25, "Halaman \(index + 1) tidak berukuran A4.")
    pages.append(page.selection(for: bounds)?.string ?? "")
    links.append(contentsOf: page.annotations.compactMap {
        (($0.action as? PDFActionURL)?.url ?? $0.url)?.absoluteString
    })
}

let text = pages.joined(separator: "\n").precomposedStringWithCanonicalMapping
let collapsed = text.split(whereSeparator: \.isWhitespace).joined(separator: " ")
require(collapsed.contains("Zoë — café, Łódź, résumé, ășț, €."), "Ekstraksi sampel Unicode gagal.")
let unbroken = "KODE" + String(repeating: "ABCDEFGHIJKLMNOPQRSTUVWXYZ", count: 6) + "AKHIR"
require(collapsed.filter { !$0.isWhitespace }.contains(unbroken), "Teks panjang tanpa spasi hilang atau berubah.")
require(links == ["https://example.com/portofolio"], "Daftar anotasi tautan berbeda dari tautan yang diizinkan.")
require(!text.contains("Tautan yang harus dibuang"), "Tautan tidak aman muncul di teks PDF.")

var remainingText = collapsed[...]
let headings = ["Ayu Fiktif", "Ringkasan", "Pengalaman"] + (1...26).map {
    String(format: "Entri sintetis %02d", $0)
}
for heading in headings {
    guard let match = remainingText.range(of: heading) else {
        require(false, "Teks hilang atau urutan baca salah: \(heading)")
        exit(1)
    }
    remainingText = remainingText[match.upperBound...]
}

print("PDF lulus: \(pdf.pageCount) halaman A4, teks dapat disalin, Unicode dan token panjang utuh, urutan baca dan tautan benar, font tertanam.")
