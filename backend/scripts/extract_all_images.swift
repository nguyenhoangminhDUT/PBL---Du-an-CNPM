import Foundation
import Vision
import AppKit

struct OCRResult: Codable {
    let filePath: String
    let folder: String
    let fileName: String
    let lines: [String]
    let fullText: String
}

// Dynamic Path Resolution (Hoạt động trên mọi máy tính khi clone từ Git)
let currentScriptURL = URL(fileURLWithPath: #file).standardized
let scriptDir = currentScriptURL.deletingLastPathComponent() // backend/scripts
let backendDir = scriptDir.deletingLastPathComponent()       // backend
let projectRoot = backendDir.deletingLastPathComponent()    // Workspace root

// Hỗ trợ truyền tham số dòng lệnh hoặc tự động lấy đường dẫn mặc định
let args = CommandLine.arguments
let defaultInputDir = projectRoot.appendingPathComponent("ÔN THI").path
let defaultOutputDir = backendDir.appendingPathComponent("data/raw_ocr_results.json").path

let rootDir = args.count > 1 ? args[1] : defaultInputDir
let outputPath = args.count > 2 ? args[2] : defaultOutputDir

print("📁 Thư mục ảnh nguồn: \(rootDir)")
print("📄 Đường dẫn kết quả JSON: \(outputPath)")

let fileManager = FileManager.default
guard let enumerator = fileManager.enumerator(atPath: rootDir) else {
    print("❌ Lỗi: Không thể mở thư mục ảnh tại: \(rootDir)")
    print("👉 Hướng dẫn sử dụng: swift extract_all_images.swift [đường_dẫn_thư_mục_ảnh] [đường_dẫn_file_json_đầu_ra]")
    exit(1)
}

var imagePaths: [String] = []
while let element = enumerator.nextObject() as? String {
    let lower = element.lowercased()
    if lower.hasSuffix(".jpg") || lower.hasSuffix(".jpeg") || lower.hasSuffix(".png") {
        imagePaths.append(element)
    }
}

imagePaths.sort()
print("Found \(imagePaths.count) images to process...")

var allResults: [OCRResult] = []
let total = imagePaths.count

for (index, relPath) in imagePaths.enumerated() {
    let fullPath = (rootDir as NSString).appendingPathComponent(relPath)
    let folder = (relPath as NSString).deletingLastPathComponent
    let fileName = (relPath as NSString).lastPathComponent
    
    guard let image = NSImage(contentsOfFile: fullPath),
          let tiffData = image.tiffRepresentation,
          let bitmap = NSBitmapImageRep(data: tiffData),
          let cgImage = bitmap.cgImage else {
        print("[\(index + 1)/\(total)] Failed to load: \(relPath)")
        continue
    }
    
    var lines: [String] = []
    let request = VNRecognizeTextRequest { (req, err) in
        guard let observations = req.results as? [VNRecognizedTextObservation] else { return }
        // Sort lines generally from top to bottom
        let sorted = observations.sorted { obs1, obs2 in
            let y1 = obs1.boundingBox.origin.y
            let y2 = obs2.boundingBox.origin.y
            if abs(y1 - y2) > 0.02 {
                return y1 > y2
            }
            return obs1.boundingBox.origin.x < obs2.boundingBox.origin.x
        }
        for obs in sorted {
            if let top = obs.topCandidates(1).first {
                lines.append(top.string)
            }
        }
    }
    request.recognitionLevel = .accurate
    request.recognitionLanguages = ["vi-VN", "en-US"]
    request.usesLanguageCorrection = true
    
    let handler = VNImageRequestHandler(cgImage: cgImage, options: [:])
    try? handler.perform([request])
    
    let fullText = lines.joined(separator: "\n")
    allResults.append(OCRResult(
        filePath: fullPath,
        folder: folder,
        fileName: fileName,
        lines: lines,
        fullText: fullText
    ))
    
    if (index + 1) % 20 == 0 || index + 1 == total {
        print("[\(index + 1)/\(total)] Processed: \(relPath) (\(lines.count) lines)")
    }
}

let encoder = JSONEncoder()
encoder.outputFormatting = .prettyPrinted
do {
    let outputURL = URL(fileURLWithPath: outputPath)
    let parentFolder = outputURL.deletingLastPathComponent()
    try FileManager.default.createDirectory(at: parentFolder, withIntermediateDirectories: true)
    
    let data = try encoder.encode(allResults)
    try data.write(to: outputURL)
    print("✅ SUCCESS: Saved \(allResults.count) OCR results to \(outputPath)")
} catch {
    print("❌ Failed to save JSON: \(error)")
    exit(1)
}
