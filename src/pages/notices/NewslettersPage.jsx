
import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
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
    intro: '"Reflections" — the SSKV College magazine launched in February 2016',
    year: 'Academic Year 2026–2027 | Issue 1',
    file: 'sskv_reflection_issue_1.pdf',
    details: Reflections,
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

const editors = [
  ['Dr. K. Thirumamagal', 'Principal – Chief Editor', 'Administration', 'principal@sskvcollege.edu.in', '/administration/principal', 'principal'],
  ['Ms. H. Anusha', 'Editor', 'English', 'editor@sskvcollege.edu.in', '/pdfs/faculty/english/h-anusha.pdf', 'Editor'],
  ['Dr. B. Valli', 'Associate Editor', 'Tamil', 'associateeditor@sskvcollege.edu.in', '/pdfs/faculty/tamil/dr-b-valli.pdf', 'Associateeditor'],
  ['Dr. P. Anandhalakshmi', 'Editorial Board Member', 'Commerce', 'boardmember1@sskvcollege.edu.in', '/pdfs/faculty/bcom-general/p-anandhalakshmi.pdf', 'Boardmember1'],
  ['Ms. R. K. Ramya', 'Editorial Board Member', 'Computer Science', 'Boardmember2@sskvcollege.edu.in', '/pdfs/faculty/bca/rk-ramya.pdf', 'Boardmember2'],
];

const articles = [
  'Academic Enrichment and Teaching Learning Excellence',
  'Student Induction, Orientation & Career Advancement',
  'Entrepreneurship, Industry Linkages and Skill Development',
  'Health, Wellness & Social Awareness Initiatives',
  'Environment, Sustainability & Eco-Conscious Practices',
  'Sports, Fitness & Youth Engagement',
  'Cultural Heritage, Values & Institutional Celebrations',
  'Celebrating Academic Excellence',
];

function EditorialBoard({ magazine = false }) {
  return (
    <section>
      <h3 className="text-xl font-bold text-primary-800">Editorial Board Members</h3>
      <ul className="divide-y divide-neutral-200 text-sm">
        {editors.map(([name, role, department, contact, profile, mailbox]) => {
          const email = magazine ? `${mailbox}@sskvcollege.edu.in` : contact;
          return (
          <li key={email} className="grid items-center gap-1 py-4 md:grid-cols-3 md:gap-3">
            {profile.startsWith('/pdfs/') ? (
              <a className="font-bold text-primary-800 underline underline-offset-4" href={profile} target="_blank" rel="noopener noreferrer">{name}</a>
            ) : (
              <Link className="font-bold text-primary-800 underline underline-offset-4" to={profile}>{name}</Link>
            )}
            <div>{role}<br /><span className="text-neutral-500">{department}</span></div>
            <a className="break-all text-primary-700 hover:underline" href={`mailto:${email}`}>{email}</a>
          </li>
          );
        })}
      </ul>
    </section>
  );
}

function Publisher() {
  return (
    <section>
      <h3 className="mb-2 text-xl font-bold text-primary-800">Publisher</h3>
      <address className="not-italic">S.S.K.V. College of Arts &amp; Science for Women<br />Krishnapuram Post, Kizhambi, Kanchipuram – 631551, Tamil Nadu, India.</address>
    </section>
  );
}

function Reflections() {
  return (
    <article className="mb-8 overflow-hidden rounded-2xl border border-neutral-200 bg-white text-neutral-700 leading-relaxed">
      <header className="bg-primary-800 px-6 py-7 text-center text-white">
        <p className="text-xs font-semibold uppercase tracking-widest">College Magazine</p>
        <h2 className="my-2 text-3xl font-bold text-white">Reflections Unbound</h2>
        <p className="text-sm">Every voice has a story. Every thought deserves expression. Every creation leaves a reflection.</p>
      </header>
      <div className="space-y-6 p-5 sm:p-8">
        <p>Reflections Unbound is the college magazine of S.S.K.V. College of Arts &amp; Science for Women, providing a vibrant platform for the expression of creativity, knowledge, imagination and intellectual curiosity.</p>
        <p>It brings together the voices of students and faculty members through literary works, creative expressions, artistic contributions and thought-provoking perspectives.</p>
        <dl className="grid grid-cols-2 gap-4 rounded-xl bg-primary-50 p-5 text-sm sm:grid-cols-3">
          {[
            ['Title', 'Reflections Unbound'], ['Starting Year', '2016, revived in 2026'], ['Frequency', 'Three issues per year'],
            ['Format', 'Online'], ['Type of Publication', 'College Magazine'], ['Language', 'English'],
          ].map(([label, value]) => (
            <div key={label}><dt className="font-semibold text-primary-800">{label}</dt><dd>{value}</dd></div>
          ))}
          <div className="col-span-full">
            <dt className="font-semibold text-primary-800">Subject</dt>
            <dd>Literature, Creative Writing, Education, Arts, Culture, Student Activities and Institutional Achievements</dd>
          </div>
        </dl>
        <Publisher />
        <details>
          <summary className="cursor-pointer text-lg font-bold text-primary-800">Aim and Scope</summary>
          <p className="my-3">Reflections aims to provide a creative and intellectual platform for students and faculty members to express their thoughts, ideas, talents and perspectives through literature, art and creative writing. The magazine seeks to encourage originality, imagination, critical thinking, communication skills and a spirit of literary and cultural appreciation among the academic community.</p>
          <p>Reflections welcomes contributions in the following areas</p>
          <ul className="mt-2 list-disc space-y-1 pl-6">
            <li>Poetry, short stories and creative writing</li>
            <li>Essays, articles and literary interpretations</li>
            <li>Student perspectives on education and contemporary issues</li>
            <li>Faculty reflections and academic contributions</li>
            <li>Art, paintings, illustrations and photography</li>
            <li>Tamil and English literary contributions</li>
            <li>Cultural heritage, traditions and social awareness</li>
            <li>Campus experiences, student achievements and institutional activities</li>
            <li>Women’s empowerment, leadership and social responsibility</li>
            <li>Innovative ideas, emerging trends and interdisciplinary perspectives</li>
          </ul>
        </details>
        <EditorialBoard magazine />
        <table className="w-full text-left text-sm">
          <thead className="bg-primary-50 text-primary-800">
            <tr><th className="p-3">Publication Period</th><th className="p-3">Bibliographic Details</th></tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {['June – August', 'September – December', 'January – March'].map((period, index) => (
              <tr key={period}><td className="p-3">{period}</td><td className="p-3">Volume 1, Issue {index + 1}</td></tr>
            ))}
          </tbody>
        </table>
        <details className="border-t border-neutral-200 pt-4">
          <summary className="cursor-pointer text-lg font-bold text-primary-800">Author Guidelines</summary>
          <p className="mt-3">Reflections welcomes original and creative contributions from students and faculty members of S.S.K.V. College of Arts &amp; Science for Women.</p>
          <h4 className="my-3 font-bold text-primary-800">Submission Categories</h4>
          <ul className="list-disc space-y-1 pl-6">
            <li>Poetry and short stories</li>
            <li>Essays and articles</li>
            <li>Literary and creative writing</li>
            <li>Artwork, illustrations and photography</li>
            <li>Reflections on education, society and culture</li>
            <li>Faculty contributions and student experiences</li>
          </ul>
          <h4 className="my-3 font-bold text-primary-800">Submission Requirements</h4>
          <ol className="list-decimal space-y-1 pl-6">
            <li>All submissions must be original and unpublished.</li>
            <li>Articles must be submitted in English or Tamil.</li>
            <li>Contributions should be relevant to the theme and objectives of the magazine.</li>
            <li>Authors must provide their full name, designation or course, department and contact details.</li>
            <li>Articles must be properly titled and submitted in an editable digital format.</li>
            <li>Photographs and artwork must be original or submitted with appropriate permissions.</li>
            <li>Plagiarised or previously published material will not be considered.</li>
            <li>The editorial board reserves the right to edit submissions for language, clarity and presentation.</li>
            <li>Publication is subject to editorial review and approval.</li>
            <li>Submission does not guarantee publication.</li>
          </ol>
        </details>
      </div>
    </article>
  );
}

function Chronicles() {
  return (
    <article className="mb-12 overflow-hidden rounded-2xl border border-neutral-200 bg-white text-neutral-700 leading-relaxed">
      <header className="bg-primary-800 px-6 py-7 text-center text-white">
        <p className="text-xs font-semibold uppercase tracking-widest">Annual Institutional Newsletter</p>
        <h2 className="my-2 text-3xl font-bold text-white">SSKV Chronicles</h2>
        <p className="text-sm">A Yearly Chronicle of Academic Excellence, Institutional Achievements and Campus Life.</p>
      </header>
      <div className="space-y-6 p-5 sm:p-8">
        <p>SSKV Chronicles is the annual institutional newsletter of S.S.K.V. College of Arts &amp; Science for Women. It documents the academic accomplishments, curricular and co-curricular activities, faculty contributions, student achievements, extension programmes, institutional initiatives and significant events of the college.</p>
        <p>It serves as a record of the institution’s progress, accomplishments and continuing commitment to women’s education.</p>
        <dl className="grid grid-cols-2 gap-4 rounded-xl bg-primary-50 p-5 text-sm sm:grid-cols-3">
          {[
            ['Title', 'SSKV Chronicles'], ['Starting Year', 'March 2026'], ['Frequency', 'Annual'],
            ['Format', 'Online'], ['Type of Publication', 'Newsletter'], ['Language', 'English'],
          ].map(([label, value]) => (
            <div key={label}><dt className="font-semibold text-primary-800">{label}</dt><dd>{value}</dd></div>
          ))}
          <div className="col-span-full">
            <dt className="font-semibold text-primary-800">Subject</dt>
            <dd>Higher Education – Institutional Activities, Academic Developments, Student Achievements, Faculty Achievements, Extension Activities and Campus Events</dd>
          </div>
        </dl>
        <EditorialBoard />
        <Publisher />
        <details className="border-t border-neutral-200 pt-4">
          <summary className="cursor-pointer text-lg font-bold text-primary-800">Articles</summary>
          <ol className="mt-3 list-decimal space-y-1 pl-6">
            {articles.map(title => <li key={title}>{title}</li>)}
          </ol>
          <h4 className="my-3 font-bold text-primary-800">Proposed articles for 2027</h4>
          <ol start={9} className="list-decimal space-y-1 pl-6">
            <li>SSKV: A Year of Academic Excellence and Institutional Growth</li>
            <li>Beyond the Classroom: Student Achievements, Social Responsibility and Community Engagement</li>
          </ol>
        </details>
      </div>
    </article>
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
          />

          <Chronicles />

          {newsletters.map((n, i) => (

            <AnimatedSection
              key={n.file}
              delay={i * 0.06}
            >

              <div className="mb-10">

                {n.intro && (
                  <p className="mx-auto mb-6 max-w-2xl text-center text-lg text-neutral-600">
                    {n.intro}
                  </p>
                )}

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

                {n.details && <n.details />}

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
