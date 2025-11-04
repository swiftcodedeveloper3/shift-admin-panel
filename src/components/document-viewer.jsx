import { useState } from "react";
import { X, Download, Eye, FileText, ImageIcon } from "lucide-react";
import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export default function DocumentsViewer({ driver, onClose }) {
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [showDocument, setShowDocument] = useState(false);
  const [numPages, setNumPages] = useState(null);

  const getFileType = (url) => {
    const extension = url.split(".").pop().toLowerCase();
    if (extension === "pdf") {
      return "PDF";
    } else if (["jpg", "jpeg", "png", "gif", "avif"].includes(extension)) {
      return "Image";
    } else {
      return "Document";
    }
  };

  driver.documents = driver.documents.map((doc) => {
    const type = getFileType(doc.url);
    return { ...doc, type: type };
  });

  const getDocumentIcon = (type) => {
    console.log(type);
    const lowerType = type.toLowerCase();
    if (lowerType === "pdf") {
      return <FileText className="w-5 h-5" />;
    }
    return <ImageIcon className="w-5 h-5" />;
  };

  const getDocumentUrl = (url) => {
    return import.meta.env.VITE_API_IMAGE_BASE_URL + url;
  };

  const handleDownload = async (doc) => {
    try {
      const response = await fetch(getDocumentUrl(doc.url), {
        method: "GET",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch file");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = doc.name || `${doc.type}_${driver.name}`;
      document.body.appendChild(link);
      link.click();

      // Cleanup
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-2xl border border-gray-700 w-full max-w-6xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <div>
            <h2 className="text-2xl font-bold text-emerald-400">Documents</h2>
            <p className="text-gray-400 mt-1">
              {driver.name} - {driver.email}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex h-[calc(90vh-120px)]">
          {/* Documents List */}
          <div className="w-1/3 border-r border-gray-700 p-4 overflow-y-auto">
            <h3 className="text-lg font-semibold text-white mb-4">
              All Documents ({driver.documents?.length || 0})
            </h3>

            {driver.documents && driver.documents.length > 0 ? (
              <div className="space-y-3">
                {driver.documents.map((doc, index) => (
                  <div
                    key={index}
                    className={`cursor-pointer transition-all border border-gray-600 bg-gray-800 hover:bg-gray-750 rounded-lg p-4 ${
                      selectedDocument === doc
                        ? "ring-2 ring-emerald-400 bg-gray-750"
                        : ""
                    }`}
                    onClick={() => setSelectedDocument(doc)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-emerald-400">
                        {getDocumentIcon(doc.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-white truncate">
                          {doc.name}
                        </p>
                        <span className="inline-block mt-1 px-2 py-1 text-xs font-medium bg-gray-700 text-gray-300 rounded-md">
                          {doc.name}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <FileText className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500">No documents uploaded</p>
              </div>
            )}
          </div>

          {/* Document Preview */}
          <div className="flex-1 p-6 overflow-y-auto">
            {selectedDocument ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {selectedDocument.name || selectedDocument.type}
                    </h3>
                    <p className="text-gray-400 mt-1">
                      Document Type: {selectedDocument.type}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowDocument(!showDocument)}
                      className="flex items-center px-3 py-2 text-sm font-medium text-gray-300 bg-transparent border border-gray-600 rounded-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View Full
                    </button>
                    <button
                      onClick={() => handleDownload(selectedDocument)}
                      className="flex items-center px-3 py-2 text-sm font-medium text-gray-300 bg-transparent border border-gray-600 rounded-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-colors cursor-pointer"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </button>
                  </div>
                </div>

                {/* Document Preview */}
                <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                  {selectedDocument.type === "PDF" ? (
                    <div className="w-full flex justify-center">
                      <Document
                        file={getDocumentUrl(selectedDocument.url)}
                        onLoadSuccess={({ numPages }) => setNumPages(numPages)}
                      >
                        {Array.from(new Array(numPages), (_, i) => (
                          <Page
                            key={`page_${i + 1}`}
                            pageNumber={i + 1}
                            width={600}
                          />
                        ))}
                      </Document>
                    </div>
                  ) : (
                    <img
                      src={
                        getDocumentUrl(selectedDocument.url) ||
                        "/placeholder.svg"
                      }
                      alt={selectedDocument.name || selectedDocument.type}
                      className="w-full h-auto max-h-[500px] object-contain rounded-lg"
                    />
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <FileText className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">
                    Select a document to preview
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {showDocument && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-2xl border border-gray-700 w-full max-w-6xl max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-700">
              <div>
                <h2 className="text-2xl font-bold text-emerald-400">
                  {selectedDocument.name || selectedDocument.type}
                </h2>
                <p className="text-gray-400 mt-1">
                  Document Type: {selectedDocument.type}
                </p>
              </div>
              <button
                onClick={() => setShowDocument(false)}
                className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            {selectedDocument.type === "PDF" ? (
              <div className="flex-1 p-6 overflow-y-auto">
                <Document
                  file={getDocumentUrl(selectedDocument.url)}
                  onLoadSuccess={({ numPages }) => setNumPages(numPages)}
                >
                  {Array.from(new Array(numPages), (_, i) => (
                    <Page key={`page_${i + 1}`} pageNumber={i + 1} />
                  ))}
                </Document>
              </div>
            ) : (
              <div className="flex-1 p-6 overflow-y-auto">
                <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                  <img
                    src={
                      getDocumentUrl(selectedDocument.url)
                    }
                    alt={selectedDocument.name || selectedDocument.type}
                    className="w-full h-auto max-h-[500px] object-contain rounded-lg"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
