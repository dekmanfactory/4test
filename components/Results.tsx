import React, { useEffect, useRef, useState } from 'react';
import { SummaryStyle, STYLE_LABELS } from '../types';

interface ResultItem {
  style: SummaryStyle;
  content: string;
}

interface ResultsProps {
  results: ResultItem[];
  originalFileName: string;
}

export const Results: React.FC<ResultsProps> = ({ results, originalFileName }) => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const contentRef = useRef<HTMLDivElement>(null);

  const activeResult = results[activeTab];

  useEffect(() => {
    // Render the currently active tab content
    if (contentRef.current && window.marked && window.DOMPurify && activeResult) {
      const rawHtml = window.marked.parse(activeResult.content);
      const cleanHtml = window.DOMPurify.sanitize(rawHtml);
      contentRef.current.innerHTML = cleanHtml;

      // Update styling class wrapper
      const wrapper = contentRef.current.parentElement;
      if (wrapper) {
        // Remove old style classes
        wrapper.className = wrapper.className.replace(/style-\w+/g, '').trim();
        // Add new style class + padding
        wrapper.classList.add(`style-${activeResult.style}`);
      }
    }
  }, [activeResult]);

  // Generate Filename: YYYYMMDDHHMM-Style-OriginalName.html
  const getDownloadFilename = (style: SummaryStyle) => {
    const now = new Date();
    const timestamp = now.toISOString().replace(/[-:T.]/g, '').slice(0, 12); // YYYYMMDDHHMM

    // Remove original extension and clean up
    const baseName = originalFileName.replace(/\.[^/.]+$/, "").replace(/[^a-zA-Z0-9가-힣\-_]/g, "_");
    const styleName = STYLE_LABELS[style].split('.')[1].trim().replace(/\s/g, '');

    return `${timestamp}-${styleName}-${baseName}.html`;
  };

  const getStylesForExport = () => {
    // Defines the CSS styles to be embedded in the HTML document.
    return `
      body { font-family: sans-serif; line-height: 1.6; color: #37352f; padding: 40px; max-width: 900px; margin: 0 auto; }
      table { border-collapse: collapse; width: 100%; border: 1px solid #ccc; margin: 1em 0; }
      th, td { border: 1px solid #ccc; padding: 8px; }
      img { max-width: 100%; height: auto; }
      blockquote { background: #f9f9f9; border-left: 4px solid #ccc; margin: 1.5em 10px; padding: 0.5em 10px; }

      /* Include all custom styles defined in index.html */
      /* 1. Minimal Style */
      .style-minimal { font-family: 'Helvetica', 'Arial', sans-serif; color: #111; max-width: 65ch; margin: 0 auto; }
      .style-minimal h1 { font-weight: 700; font-size: 2.2em; margin-bottom: 1em; letter-spacing: -0.02em; }
      .style-minimal h2 { font-weight: 600; font-size: 1.5em; margin-top: 2em; border-bottom: 2px solid #000; padding-bottom: 0.2em; }
      .style-minimal table { width: 100%; border-collapse: collapse; margin: 2em 0; }
      .style-minimal th { border-bottom: 2px solid #000; text-align: left; padding: 0.5em; font-weight: 700; }
      .style-minimal td { border-bottom: 1px solid #ddd; padding: 0.5em; }

      /* 2. Notion Style */
      .style-notion { font-family: ui-sans-serif, sans-serif; color: #37352f; }
      .style-notion h1 { font-size: 2.5em; margin-bottom: 0.5rem; font-weight: 700; }
      .style-notion h2 { font-size: 1.5em; border-bottom: 1px solid #E9E9E7; padding-bottom: 0.3em; margin-top: 1.4em; }
      .style-notion blockquote { border-left: 3px solid #37352f; padding-left: 1rem; color: #5A5A55; font-style: italic; background: #fafafa; padding: 10px; border-radius: 0 4px 4px 0; }
      .style-notion table { width: 100%; border: 1px solid #E9E9E7; border-collapse: collapse; margin: 1rem 0; font-size: 14px; }
      .style-notion th { background-color: #F7F7F5; padding: 8px 10px; border: 1px solid #E9E9E7; }
      .style-notion td { padding: 8px 10px; border: 1px solid #E9E9E7; }

      /* 3. Cards Style */
      .style-cards { background-color: #f3f4f6; padding: 20px; border-radius: 8px; }
      .style-cards h1 { text-align: center; color: #1f2937; margin-bottom: 40px; }
      .style-cards h2 { background: white; padding: 15px 20px; border-radius: 8px 8px 0 0; margin-top: 30px; margin-bottom: 0; border-bottom: 1px solid #e5e7eb; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
      .style-cards p, .style-cards ul, .style-cards table { background: white; padding: 20px; margin: 0; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
      .style-cards ul { padding-left: 40px; }
      .style-cards h2 + * { border-radius: 0 0 8px 8px; }

      /* 4. Manual/Guide */
      .style-manual { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
      .style-manual h1 { color: #0284c7; text-transform: uppercase; border-bottom: 4px solid #0284c7; padding-bottom: 10px; }
      .style-manual h2 { background-color: #e0f2fe; color: #0369a1; padding: 10px; border-left: 5px solid #0284c7; margin-top: 30px; }
      .style-manual ul { list-style: none; padding: 0; }
      .style-manual li::before { content: "✓"; color: #0284c7; font-weight: bold; margin-right: 10px; }
      .style-manual strong { color: #c2410c; background: #ffedd5; padding: 0 4px; }

      /* 5. Dashboard */
      .style-dashboard { font-family: 'Inter', sans-serif; background: #0f172a !important; color: #e2e8f0 !important; padding: 30px; border-radius: 10px; }
      .style-dashboard h1 { color: #38bdf8 !important; font-size: 2em; border-bottom: 1px solid #334155; padding-bottom: 20px; }
      .style-dashboard h2 { color: #f472b6 !important; text-transform: uppercase; font-size: 0.9em; letter-spacing: 2px; margin-top: 40px; }
      .style-dashboard h3 { color: #818cf8 !important; margin-top: 20px; }
      .style-dashboard p, .style-dashboard li { color: #cbd5e1 !important; }
      .style-dashboard table { width: 100%; color: #94a3b8 !important; font-size: 0.9em; border-collapse: collapse; margin-top: 1em; }
      .style-dashboard th { text-align: left; color: #e2e8f0 !important; padding: 10px; border-bottom: 1px solid #334155 !important; }
      .style-dashboard td { padding: 10px; border-bottom: 1px solid #1e293b !important; color: #cbd5e1 !important; }
      .style-dashboard strong { color: #fff !important; font-weight: 700; }
      .style-dashboard blockquote { border-left: 4px solid #38bdf8; background: #1e293b; padding: 10px; color: #94a3b8; margin: 1em 0; }

      /* 6. Report */
      .style-report { font-family: 'Georgia', serif; color: #2c3e50; line-height: 1.8; }
      .style-report h1 { color: #1a252f; text-align: center; font-size: 2.5em; margin-bottom: 2em; }
      .style-report h2 { color: #2980b9; border-bottom: 2px solid #2980b9; padding-bottom: 5px; margin-top: 2em; }
      .style-report p { text-align: justify; }
      .style-report table { width: 100%; border: 2px solid #2c3e50; }
      .style-report th { background: #2c3e50; color: white; padding: 10px; }
      .style-report td { padding: 10px; border: 1px solid #bdc3c7; }

      /* 7. Dev Docs */
      .style-dev { font-family: 'Segoe UI', sans-serif; color: #333; }
      .style-dev h1, .style-dev h2, .style-dev h3 { font-family: 'Monaco', 'Courier New', monospace; color: #24292e; }
      .style-dev h1 { border-bottom: 1px solid #eaecef; padding-bottom: 0.3em; }
      .style-dev h2 { margin-top: 24px; font-weight: 600; padding-bottom: 0.3em; border-bottom: 1px solid #eaecef; }
      .style-dev code { background-color: rgba(27,31,35,0.05); padding: 0.2em 0.4em; border-radius: 3px; font-family: monospace; }
      .style-dev blockquote { border-left: 4px solid #28a745; background: #f0fff4; padding: 1em; color: #22863a; }

      /* 8. Presentation */
      .style-presentation { font-family: 'Arial', sans-serif; font-size: 18px; }
      .style-presentation h1 { font-size: 3em; color: #4f46e5; text-align: center; margin: 1em 0; }
      .style-presentation h2 { background: #4f46e5; color: white; padding: 10px 20px; border-radius: 50px; display: inline-block; margin-top: 1.5em; }
      .style-presentation ul { font-size: 1.2em; margin-top: 1em; }
      .style-presentation li { margin-bottom: 0.5em; padding-left: 10px; }
      .style-presentation p { font-size: 1.1em; }
      
      /* 9. Storytelling */
      .style-story { font-family: 'Merriweather', 'Georgia', serif; line-height: 2; color: #4a4a4a; max-width: 70ch; margin: 0 auto; background: #fffbf0; padding: 40px; }
      .style-story h1 { font-style: italic; text-align: center; color: #8b4513; margin-bottom: 50px; }
      .style-story h2 { font-weight: normal; color: #cd853f; border-bottom: 1px dashed #cd853f; text-align: center; display: block; margin-top: 40px; }
      .style-story p::first-letter { font-size: 3em; float: left; line-height: 0.8; margin-right: 0.1em; color: #8b4513; }

      /* 10. Wiki/Internal */
      .style-wiki { font-family: sans-serif; border: 1px solid #ccc; background: #fff; }
      .style-wiki h1 { background: #f8f9fa; border-bottom: 1px solid #eaecf0; padding: 20px; margin: 0; font-size: 1.8em; }
      .style-wiki h2 { color: #0052cc; margin: 20px; border-bottom: 2px solid #0052cc; padding-bottom: 5px; width: fit-content; }
      .style-wiki p, .style-wiki ul, .style-wiki table { margin: 20px; }
      .style-wiki table { border: 1px solid #ccc; width: calc(100% - 40px); }
      .style-wiki th { background: #deebff; color: #0052cc; }

      /* 11. Academic */
      .style-academic { font-family: 'Times New Roman', Times, serif; color: #000; line-height: 1.8; text-align: justify; }
      .style-academic h1 { font-size: 1.8em; text-align: center; text-transform: uppercase; margin-bottom: 2em; }
      .style-academic h2 { font-size: 1.3em; font-weight: bold; margin-top: 1.5em; }
      .style-academic p { text-indent: 1.5em; margin-bottom: 0.5em; }
      .style-academic blockquote { font-size: 0.9em; margin: 1em 2em; padding-left: 1em; border-left: 3px solid #ccc; }

      /* 12. Blog */
      .style-blog { font-family: 'Open Sans', sans-serif; color: #333; max-width: 800px; margin: 0 auto; }
      .style-blog h1 { font-weight: 800; color: #2d3748; margin-bottom: 0.5em; }
      .style-blog h2 { color: #3182ce; margin-top: 1.5em; border-left: 5px solid #3182ce; padding-left: 10px; }
      .style-blog p { margin-bottom: 1.2em; font-size: 1.1em; }
      .style-blog strong { background: linear-gradient(120deg, #84fab0 0%, #8fd3f4 100%); padding: 0 4px; }

      /* 13. ELI5 (Child) */
      .style-eli5 { font-family: 'Comic Sans MS', 'Chalkboard SE', sans-serif; font-size: 1.2em; color: #444; }
      .style-eli5 h1 { color: #ff6b6b; text-align: center; border: 3px dashed #ff6b6b; padding: 15px; border-radius: 15px; }
      .style-eli5 h2 { color: #4ecdc4; margin-top: 30px; }
      .style-eli5 p { background: #f7fff7; padding: 15px; border-radius: 10px; margin-bottom: 10px; }
      
      /* 14. Marketing */
      .style-marketing { font-family: 'Montserrat', sans-serif; }
      .style-marketing h1 { font-weight: 900; text-transform: uppercase; letter-spacing: -1px; color: #111; font-size: 3em; line-height: 1; }
      .style-marketing h2 { color: #e11d48; font-weight: 700; margin-top: 40px; }
      .style-marketing p { font-size: 1.2em; color: #333; margin-bottom: 20px; }
      .style-marketing blockquote { font-size: 1.5em; font-weight: 700; color: #111; border-left: none; text-align: center; padding: 40px; }

      /* 15. Legal */
      .style-legal { font-family: 'Book Antiqua', Palatino, serif; font-size: 0.95em; color: #222; border: 1px solid #000; padding: 40px; background: #fff; }
      .style-legal h1 { text-align: center; text-decoration: underline; text-transform: uppercase; font-size: 1.2em; margin-bottom: 30px; }
      .style-legal h2 { text-transform: uppercase; font-size: 1em; margin-top: 20px; }
      .style-legal p { text-align: justify; margin-bottom: 10px; numbering: decimal; }
      
      /* 16. Bullet */
      .style-bullet { font-family: sans-serif; }
      .style-bullet h1 { border-bottom: 3px solid #333; padding-bottom: 10px; }
      .style-bullet ul { list-style-type: square; padding-left: 20px; }
      .style-bullet li { margin-bottom: 8px; line-height: 1.5; font-size: 1.05em; }
      .style-bullet strong { color: #d97706; }

      /* 17. News */
      .style-news { font-family: 'Times', serif; column-count: 2; column-gap: 40px; text-align: justify; }
      .style-news h1 { column-span: all; text-align: center; font-family: 'Impact', sans-serif; font-weight: normal; font-size: 3em; margin-bottom: 20px; border-bottom: 1px solid #000; padding-bottom: 10px; }
      .style-news h2 { column-span: all; font-weight: bold; font-style: italic; border-bottom: 1px solid #ccc; margin-top: 0; }
      .style-news p::first-letter { font-weight: bold; font-size: 1.2em; }

      /* 18. Email */
      .style-email { font-family: Arial, sans-serif; background: #fff; border: 1px solid #ddd; padding: 20px; max-width: 700px; margin: 0 auto; box-shadow: 0 2px 5px rgba(0,0,0,0.05); }
      .style-email h1 { font-size: 1.4em; border-bottom: 1px solid #eee; padding-bottom: 10px; margin-bottom: 20px; color: #333; }
      .style-email h2 { font-size: 1.1em; color: #555; margin-top: 20px; }
      .style-email p { margin-bottom: 15px; color: #222; }

      /* 19. Textbook */
      .style-textbook { font-family: sans-serif; line-height: 1.7; }
      .style-textbook h1 { background: #3b82f6; color: white; padding: 15px; border-radius: 8px; text-align: center; }
      .style-textbook h2 { color: #1d4ed8; border-bottom: 2px solid #93c5fd; padding-bottom: 5px; margin-top: 30px; }
      .style-textbook strong { color: #d946ef; font-weight: bold; }
      .style-textbook blockquote { background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 8px; padding: 15px; margin: 15px 0; color: #1e3a8a; }

      /* 20. Debate */
      .style-debate { font-family: sans-serif; max-width: 800px; margin: 0 auto; }
      .style-debate h1 { text-align: center; color: #4b5563; }
      .style-debate h2 { background: #f3f4f6; padding: 10px 20px; border-radius: 50px; display: inline-block; margin-top: 20px; font-size: 1em; color: #111; }
      .style-debate p { background: white; border: 1px solid #e5e7eb; padding: 15px; border-radius: 0 15px 15px 15px; margin-top: 10px; box-shadow: 0 1px 2px rgba(0,0,0,0.05); }
    `;
  };

  const handleDownload = async (e: React.MouseEvent, result: ResultItem) => {
    e.stopPropagation(); // Prevent tab switching if clicked from sidebar

    const styles = getStylesForExport();
    // Re-parse purely for file generation to ensure isolation
    const rawHtml = window.marked.parse(result.content);
    const cleanHtml = window.DOMPurify.sanitize(rawHtml);

    const fullHtml = `
      <!DOCTYPE html>
      <html lang="ko">
      <head>
        <meta charset="UTF-8">
        <title>${STYLE_LABELS[result.style]} - ScholarSync</title>
        <style>
          ${styles}
        </style>
      </head>
      <body class="style-${result.style}">
        ${cleanHtml}
      </body>
      </html>
    `;

    // Add charset to blob type
    const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8' });
    const filename = getDownloadFilename(result.style);

    try {
      // 1. Try Simple Save File Picker (Modern Browsers)
      // This allows the user to choose the folder and filename
      // @ts-ignore
      if (window.showSaveFilePicker) {
        // @ts-ignore
        const handle = await window.showSaveFilePicker({
          suggestedName: filename,
          types: [{
            description: 'HTML Webpage',
            accept: { 'text/html': ['.html'] },
          }],
        });

        // @ts-ignore
        const writable = await handle.createWritable();
        await writable.write(blob);
        await writable.close();
        return; // Success
      }
    } catch (err: any) {
      // If user cancelled, stop.
      if (err.name === 'AbortError') return;
      console.warn('File Picker failed, falling back to download link:', err);
    }

    // 2. Fallback: Classic Download Link
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();

    // Cleanup
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
  };

  if (results.length === 0) return null;

  return (
    <div className="w-full max-w-7xl mx-auto mb-24 animate-fade-in-up flex flex-col md:flex-row gap-6">

      {/* Left Sidebar (List Box) */}
      <aside className="w-full md:w-72 flex-shrink-0 flex flex-col gap-3 h-fit">

        {/* Simple List Container */}
        <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm sticky top-20">
          <h3 className="font-bold text-slate-800 mb-3 px-2 flex items-center gap-2 text-sm">
            <span>🗂️</span> 분석 목록
          </h3>

          <div className="flex flex-col gap-1 max-h-[70vh] overflow-y-auto pr-1 custom-scrollbar">
            {results.map((res, index) => {
              const isActive = index === activeTab;

              return (
                <div
                  key={res.style}
                  onClick={() => setActiveTab(index)}
                  className={`
                    group flex items-center justify-between p-2.5 rounded-lg cursor-pointer transition-all border select-none
                    ${isActive
                      ? 'bg-blue-50 border-blue-200 shadow-sm'
                      : 'bg-transparent border-transparent hover:bg-slate-50 hover:border-slate-100'}
                  `}
                >
                  {/* Label */}
                  <div className="flex-1 min-w-0 pr-2">
                    <p className={`text-sm font-semibold truncate ${isActive ? 'text-blue-700' : 'text-slate-700'}`}>
                      {STYLE_LABELS[res.style].split('.')[1].trim()}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {STYLE_LABELS[res.style].split('.')[0]}
                    </p>
                  </div>

                  {/* Sidebar Quick Download Button */}
                  <button
                    onClick={(e) => handleDownload(e, res)}
                    title="HTML 다운로드"
                    className={`
                      w-7 h-7 flex items-center justify-center rounded-full hover:bg-blue-100 text-slate-400 hover:text-blue-600 transition-colors
                      ${isActive ? 'text-blue-400' : ''}
                    `}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M12 12.75l-3-3m0 0l3-3m-3 3h7.5" transform="rotate(-90 12 12)" />
                    </svg>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Right Content Area */}
      <main className="flex-1 min-w-0">
        <div className="bg-white rounded-xl shadow-sm border border-[#E9E9E7] overflow-hidden min-h-[800px]">
          {/* Content Header */}
          <div className="bg-[#F7F7F5] border-b border-[#E9E9E7] px-6 py-4 flex flex-wrap gap-4 items-center justify-between sticky top-0 z-10">
            <h2 className="text-lg font-bold text-[#37352f] flex items-center gap-2">
              <span className="text-xl">🎨</span>
              {STYLE_LABELS[activeResult.style]}
            </h2>

            <button
              onClick={(e) => handleDownload(e, activeResult)}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg text-sm shadow-sm transition-all flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M12 9v9m0 0l3-3m-3 3l-3-3" />
              </svg>
              <span>HTML 다운로드</span>
            </button>
          </div>

          {/* Actual Content */}
          <div className={`p-[40px] md:p-[60px] style-${activeResult.style}`}>
            <div ref={contentRef} />
          </div>
        </div>
      </main>

    </div>
  );
};