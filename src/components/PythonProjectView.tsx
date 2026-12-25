import React, { useState } from 'react';
import JSZip from 'jszip';
import { Check, Copy, Download, FileCode2, FileText } from 'lucide-react';

import appPy from '../../python_streamlit_dashboard/app.py?raw';
import dataGenPy from '../../python_streamlit_dashboard/data_generator.py?raw';
import chartsPy from '../../python_streamlit_dashboard/charts.py?raw';
import stylesPy from '../../python_streamlit_dashboard/styles.py?raw';
import pagesPy from '../../python_streamlit_dashboard/pages_views.py?raw';
import requirementsTxt from '../../python_streamlit_dashboard/requirements.txt?raw';
import readmeMd from '../../python_streamlit_dashboard/README.md?raw';

interface ProjectFile {
  name: string;
  role: string;
  content: string;
  kind: 'py' | 'doc';
}

const PROJECT_FILES: ProjectFile[] = [
  { name: 'app.py', role: 'Streamlit entry point, sidebar filters, hero banner & KPIs', content: appPy, kind: 'py' },
  { name: 'data_generator.py', role: 'Pandas & NumPy simulated dataset, filtering & KPI engine', content: dataGenPy, kind: 'py' },
  { name: 'charts.py', role: 'All 7 interactive Plotly visualizations (red & burgundy)', content: chartsPy, kind: 'py' },
  { name: 'styles.py', role: 'Custom Air India red-and-white glassmorphism CSS', content: stylesPy, kind: 'py' },
  { name: 'pages_views.py', role: 'Modular dashboard pages & summary tables', content: pagesPy, kind: 'py' },
  { name: 'requirements.txt', role: 'Python packages to install via pip', content: requirementsTxt, kind: 'doc' },
  { name: 'README.md', role: 'Step-by-step beginner guide for VS Code', content: readmeMd, kind: 'doc' },
];

export const PythonProjectView: React.FC = () => {
  const [selectedName, setSelectedName] = useState<string>('app.py');
  const [copied, setCopied] = useState(false);
  const [zipping, setZipping] = useState(false);

  const selectedFile = PROJECT_FILES.find((f) => f.name === selectedName) ?? PROJECT_FILES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(selectedFile.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadSingle = (file: ProjectFile) => {
    const blob = new Blob([file.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleDownloadZip = async () => {
    setZipping(true);
    try {
      const zip = new JSZip();
      const folder = zip.folder('air_india_streamlit_dashboard');
      if (!folder) return;

      for (const file of PROJECT_FILES) {
        folder.file(file.name, file.content);
      }

      // Include the two generated realistic aircraft photos in assets/
      const assetEntries = [
        {
          url: '/src/assets/images/air_india_hero_aircraft_1798225045221.jpg',
          target: 'assets/air_india_hero_aircraft.jpg',
        },
        {
          url: '/src/assets/images/air_india_fleet_wing_1798225045419.jpg',
          target: 'assets/air_india_fleet_wing.jpg',
        },
      ];

      for (const asset of assetEntries) {
        try {
          const resp = await fetch(asset.url);
          if (resp.ok) {
            const buf = await resp.arrayBuffer();
            folder.file(asset.target, buf);
          }
        } catch {
          // Skip asset if unavailable offline; Streamlit gracefully falls back
        }
      }

      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'air_india_streamlit_dashboard.zip';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } finally {
      setZipping(false);
    }
  };

  return (
    <section aria-label="Python Streamlit Project Explorer" className="space-y-5">
      <div className="glass-card rounded-2xl p-5 md:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#64152B]">
            Complete Python &amp; Streamlit Codebase
          </h2>
          <p className="text-[13px] text-[#78716C] mt-1 max-w-2xl">
            Built exclusively with Python, Streamlit, Pandas, NumPy, Plotly, and custom CSS. Download the full project folder, open it in VS Code, install <span className="font-num text-[#64152B]">requirements.txt</span>, and run <span className="font-num text-[#64152B]">streamlit run app.py</span>.
          </p>
        </div>
        <button
          type="button"
          onClick={handleDownloadZip}
          disabled={zipping}
          className="btn-brand inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          <Download className="w-4 h-4" />
          {zipping ? 'Preparing ZIP…' : 'Download Full Project (.zip)'}
        </button>
      </div>

      {/* VS Code quick-start steps */}
      <div className="glass-card rounded-2xl p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <p className="text-[11px] font-semibold text-[#A30D2D]">01. Create environment</p>
          <code className="font-num block mt-1.5 text-[12px] bg-[#F7F3F2] text-[#64152B] px-3 py-2 rounded-lg border border-[#64152B]/10">
            python -m venv .venv
          </code>
        </div>
        <div>
          <p className="text-[11px] font-semibold text-[#A30D2D]">02. Install dependencies</p>
          <code className="font-num block mt-1.5 text-[12px] bg-[#F7F3F2] text-[#64152B] px-3 py-2 rounded-lg border border-[#64152B]/10">
            pip install -r requirements.txt
          </code>
        </div>
        <div>
          <p className="text-[11px] font-semibold text-[#A30D2D]">03. Launch dashboard</p>
          <code className="font-num block mt-1.5 text-[12px] bg-[#F7F3F2] text-[#64152B] px-3 py-2 rounded-lg border border-[#64152B]/10">
            streamlit run app.py
          </code>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[290px_1fr] gap-5 items-start">
        <div className="glass-card rounded-2xl p-3 space-y-1">
          <p className="text-[11px] font-semibold text-[#78716C] px-3 py-1.5">
            python_streamlit_dashboard/
          </p>
          {PROJECT_FILES.map((file) => {
            const active = file.name === selectedFile.name;
            const Icon = file.kind === 'py' ? FileCode2 : FileText;
            return (
              <button
                key={file.name}
                type="button"
                onClick={() => {
                  setSelectedName(file.name);
                  setCopied(false);
                }}
                aria-current={active ? 'true' : undefined}
                className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors flex items-start gap-2.5 cursor-pointer ${
                  active
                    ? 'bg-[#A30D2D] text-white'
                    : 'text-[#64152B] hover:bg-[#A30D2D]/8'
                }`}
              >
                <Icon className="w-4 h-4 mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <p className="font-num text-[12px] font-semibold truncate">{file.name}</p>
                  <p className={`text-[11px] truncate mt-0.5 ${active ? 'text-white/80' : 'text-[#78716C]'}`}>
                    {file.role}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[#64152B]/10 bg-white/60">
            <div>
              <p className="font-num text-[13px] font-semibold text-[#64152B]">{selectedFile.name}</p>
              <p className="text-[11px] text-[#78716C]">{selectedFile.role}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold text-[#64152B] bg-[#F7F3F2] hover:bg-[#E7E2E0] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#D71920]" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button
                type="button"
                onClick={() => handleDownloadSingle(selectedFile)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold text-white bg-[#A30D2D] hover:bg-[#D71920] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                Download
              </button>
            </div>
          </div>
          <pre className="font-num text-[12px] leading-relaxed text-[#64152B] bg-[#F7F3F2]/75 p-5 overflow-x-auto max-h-[560px]">
            <code>{selectedFile.content}</code>
          </pre>
        </div>
      </div>
    </section>
  );
};
