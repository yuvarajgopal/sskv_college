
import { useState, useCallback } from 'react';
import {
  FaNewspaper,
  FaDownload,
  FaFilePdf,
  FaChevronLeft,
  FaChevronRight,
  FaSearchPlus,
  FaSearchMinus,
  FaExpand,
  FaBookOpen,
} from 'react-icons/fa';

import { Document, Page, pdfjs } from 'react-pdf';

import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

import Hero from '../../components/shared/Hero';
import SectionHeading from '../../components/shared/SectionHeading';
import AnimatedSection from '../../components/shared/AnimatedSection';

// PDF Worker Configuration
pdfjs.GlobalWorkerOptions.workerSrc =
  `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

// Newsletter and Magazine Details
const newsletters = [
  {
    title: 'SSKV Newsletter 2025–26',
    year: 'Academic Year 2025–2026',
    file: 'SSKV_Newsletter_2026.pdf',
    available: true,
    displayType: 'viewer',
  },
  {
    title: 'SSKV Reflections Magazine 2026–27',
    year: 'Academic Year 2026–2027 | Issue 1',
    file: 'sskv_reflection_issue_1.pdf',
    available: true,
    displayType: 'link',
  },
];

// PDF Viewer Component
function PDFViewer({ file }) {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.2);

  const onDocumentLoadSuccess = useCallback(({ numPages }) => {
    setNumPages(numPages);
    setPageNumber(1);
  }, []);

  const goToPrev = () =>
    setPageNumber((p) => Math.max(1, p - 1));

  const goToNext = () =>
    setPageNumber((p) => Math.min(numPages || 1, p + 1));

  const zoomIn = () =>
    setScale((s) => Math.min(2.5, s + 0.2));

  const zoomOut = () =>
    setScale((s) => Math.max(0.6, s - 0.2));

  const resetZoom = () => setScale(1.2);

  return (
    <div className="bg-white rounded-2xl border border-neutral-100 shadow-sm overflow-hidden">

      {/* PDF Viewer Toolbar */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 bg-primary-900 text-white flex-wrap">

        {/* Page Navigation */}
        <div className="flex items-center gap-2">

          <button
            onClick={goToPrev}
            disabled={pageNumber <= 1}
            aria-label="Previous page"
            className="p-2 rounded-lg hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <FaChevronLeft className="text-sm" />
          </button>

          <span className="text-sm font-medium min-w-[100px] text-center">
            Page {pageNumber} of {numPages || '...'}
          </span>

          <button
            onClick={goToNext}
            disabled={pageNumber >= (numPages || 1)}
            aria-label="Next page"
            className="p-2 rounded-lg hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <FaChevronRight className="text-sm" />
          </button>

        </div>

        {/* Zoom and Download Controls */}
        <div className="flex items-center gap-1">

          <button
            onClick={zoomOut}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors"
            title="Zoom out"
            aria-label="Zoom out"
          >
            <FaSearchMinus className="text-sm" />
          </button>

          <button
            onClick={resetZoom}
            className="px-2 py-1 rounded-lg hover:bg-white/10 transition-colors text-xs font-medium"
            title="Reset zoom"
          >
            {Math.round(scale * 100)}%
          </button>

          <button
            onClick={zoomIn}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors"
            title="Zoom in"
            aria-label="Zoom in"
          >
            <FaSearchPlus className="text-sm" />
          </button>

          <a
            href={file}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg hover:bg-white/10 transition-colors ml-2"
            title="Open fullscreen"
            aria-label="Open PDF in a new tab"
          >
            <FaExpand className="text-sm" />
          </a>

          <a
            href={file}
            download
            className="flex items-center gap-1.5 px-3 py-1.5 bg-accent-400 text-primary-900 text-xs font-bold rounded-lg hover:bg-accent-300 transition-colors ml-1"
          >
            <FaDownload className="text-[10px]" />
            Download
          </a>

        </div>
      </div>

      {/* PDF Document Display */}
      <div
        className="overflow-auto bg-neutral-200 py-6"
        style={{ maxHeight: '80vh' }}
      >
        <div className="w-max min-w-full flex justify-center">

          <Document
            file={file}
            onLoadSuccess={onDocumentLoadSuccess}

            loading={
              <div className="flex flex-col items-center justify-center py-20">
                <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mb-4" />

                <p className="text-neutral-500 text-sm">
                  Loading newsletter...
                </p>
              </div>
            }

            error={
              <div className="flex flex-col items-center justify-center py-20">
                <FaFilePdf className="text-4xl text-red-300 mb-3" />

                <p className="text-neutral-500 text-sm">
                  Failed to load PDF. Please try downloading instead.
                </p>
              </div>
            }
          >

            <Page
              pageNumber={pageNumber}
              scale={scale}
              renderTextLayer={true}
              renderAnnotationLayer={true}

              loading={
                <div className="flex items-center justify-center py-20">
                  <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
                </div>
              }
            />

          </Document>

        </div>
      </div>

      {/* Bottom Page Navigation */}
      <div className="flex items-center justify-center gap-3 px-4 py-3 bg-neutral-50 border-t border-neutral-100 flex-wrap">

        <button
          onClick={goToPrev}
          disabled={pageNumber <= 1}
          className="flex items-center gap-1.5 px-4 py-2 bg-primary-800 text-white text-xs font-bold rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary-700 transition-colors"
        >
          <FaChevronLeft className="text-[10px]" />
          Previous
        </button>

        <span className="text-neutral-500 text-sm">
          Page {pageNumber} of {numPages || '...'}
        </span>

        <button
          onClick={goToNext}
          disabled={pageNumber >= (numPages || 1)}
          className="flex items-center gap-1.5 px-4 py-2 bg-primary-800 text-white text-xs font-bold rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary-700 transition-colors"
        >
          Next
          <FaChevronRight className="text-[10px]" />
        </button>

      </div>
    </div>
  );
}

// Magazine Hyperlink Card Component
function MagazineCard({ magazine }) {
  const filePath = `/pdfs/newsletter/${magazine.file}`;

  return (
    <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300">

      <div className="h-1.5 bg-primary-800" />

      <div className="p-5 md:p-8">

        <div className="flex flex-col sm:flex-row items-start gap-5">

          {/* Magazine Icon */}
          <div className="w-20 h-24 rounded-xl bg-primary-50 flex flex-col items-center justify-center flex-shrink-0 border border-primary-100">

            <FaBookOpen className="text-4xl text-primary-700 mb-2" />

            <span className="text-[10px] font-bold text-primary-700 tracking-widest">
              MAGAZINE
            </span>

          </div>

          {/* Magazine Information */}
          <div className="flex-1 min-w-0">

            <span className="inline-block px-3 py-1 mb-3 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
              Latest Edition
            </span>

            <h4 className="text-xl md:text-2xl font-bold text-primary-800">
              Reflections Magazine
            </h4>

            <p className="text-sm font-semibold text-neutral-600 mt-1">
              Academic Year 2026–27 | Issue 1
            </p>

            <p className="text-sm text-neutral-500 leading-relaxed mt-3">
              Discover the achievements, academic excellence,
              student talents, cultural activities, campus events
              and memorable moments of SSKV College of Arts
              and Science for Women.
            </p>

            {/* Magazine Hyperlink */}
            <div className="mt-4">

              <a
                href={filePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary-700 font-semibold text-sm underline underline-offset-4 hover:text-primary-900 transition-colors"
              >
                <FaFilePdf className="text-red-600" />
                SSKV Reflections Magazine 2026–27 – Issue 1
              </a>

            </div>

            {/* Read and Download Buttons */}
            <div className="flex flex-wrap gap-3 mt-5">

              <a
                href={filePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-primary-800 text-white text-sm font-semibold rounded-lg hover:bg-primary-700 transition-colors"
              >
                <FaBookOpen />
                Read Magazine
              </a>

              <a
                href={filePath}
                download={magazine.file}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-primary-800 text-primary-800 text-sm font-semibold rounded-lg hover:bg-primary-50 transition-colors"
              >
                <FaDownload />
                Download PDF
              </a>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

// Main Newsletter Page
export default function NewslettersPage() {
  return (
    <>

      {/* Hero Section */}
      <Hero
        title="Newsletters"
        subtitle="The SSKV College newsletter — stories, achievements, and campus life"
        height="medium"
        breadcrumb="Notices › Newsletters"
      />

      {/* Newsletter and Magazine Section */}
      <section className="section-padding bg-neutral-50">

        <div className="container-custom mx-auto max-w-4xl">

          <SectionHeading
            title="College Newsletters & Magazines"
            subtitle={`"Reflections" — the SSKV College magazine launched in February 2016`}
          />

          {newsletters.map((n, i) => (

            <AnimatedSection
              key={n.file}
              delay={i * 0.06}
            >

              <div className="mb-10">

                {/* Newsletter Heading */}
                <div className="flex items-center gap-3 mb-4">

                  <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
                    <FaNewspaper className="text-primary-700" />
                  </div>

                  <div>

                    <h3 className="font-bold text-primary-800 text-lg">
                      {n.title}
                    </h3>

                    <p className="text-neutral-400 text-xs">
                      {n.year}
                    </p>

                  </div>
                </div>

                {/* Display Newsletter or Magazine */}
                {n.available ? (

                  n.displayType === 'viewer' ? (

                    <PDFViewer
                      key={n.file}
                      file={`/pdfs/newsletter/${n.file}`}
                    />

                  ) : (

                    <MagazineCard magazine={n} />

                  )

                ) : (

                  <div className="text-center py-12 bg-white rounded-2xl border border-neutral-100">

                    <FaFilePdf className="text-3xl text-neutral-200 mx-auto mb-3" />

                    <p className="text-neutral-400 text-sm">
                      Coming soon
                    </p>

                  </div>

                )}

              </div>

            </AnimatedSection>

          ))}

        </div>

      </section>

    </>
  );
}
