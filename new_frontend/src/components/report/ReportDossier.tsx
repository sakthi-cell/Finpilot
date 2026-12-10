import React, { useState } from 'react';
import {
  FileText,
  TrendingUp,
  FileSpreadsheet,
  Newspaper,
  ShieldAlert,
  Award,
  Download,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Printer,
} from 'lucide-react';
import { AnalyzeResponse } from '../../types';

interface ReportDossierProps {
  report: AnalyzeResponse;
  onReset?: () => void;
}

const AGENT_ICONS: Record<string, string> = {
  'Conversation Agent': '💬',
  'Technical Analyst': '📈',
  'Fundamental Analyst': '💼',
  'News & Sentiment Agent': '📰',
  'Risk Assessment Agent': '⚠️',
  'Synthesis Agent': '🧠',
};

export const ReportDossier: React.FC<ReportDossierProps> = ({ report, onReset }) => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [expandedBriefs, setExpandedBriefs] = useState<Record<string, boolean>>({});

  const toggleBrief = (name: string) => {
    setExpandedBriefs((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleDownloadMarkdown = () => {
    const blob = new Blob([report.raw_markdown || ''], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `finpilot_${report.ticker || 'EQUITY'}_report.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const tabs = [
    { label: '📋 Summary', icon: <FileText className="w-4 h-4 mr-1.5" /> },
    { label: '📈 Technical', icon: <TrendingUp className="w-4 h-4 mr-1.5" /> },
    { label: '💼 Fundamental', icon: <FileSpreadsheet className="w-4 h-4 mr-1.5" /> },
    { label: '📰 News & Sentiment', icon: <Newspaper className="w-4 h-4 mr-1.5" /> },
    { label: '⚠️ Risk', icon: <ShieldAlert className="w-4 h-4 mr-1.5" /> },
    { label: '🎯 Verdict', icon: <Award className="w-4 h-4 mr-1.5" /> },
    { label: '📄 Full Report', icon: <Download className="w-4 h-4 mr-1.5" /> },
  ];

  const conf = report.confidence || 'Medium';
  const confBadgeColor =
    conf.toLowerCase() === 'high'
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : conf.toLowerCase() === 'low'
        ? 'bg-rose-50 text-rose-700 border-rose-200'
        : 'bg-amber-50 text-amber-700 border-amber-200';

  return (
    <div className="space-y-6">
      {/* Dossier Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-sm">
        <div className="space-y-1.5">
          <div className="flex items-center flex-wrap gap-3">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              {report.company}
            </h2>
            <span className="px-3 py-1 rounded-lg bg-blue-50 text-blue-700 font-mono text-sm sm:text-base font-bold border border-blue-200 shadow-sm">
              {report.ticker}
            </span>
          </div>
          <p className="text-sm sm:text-base text-slate-500 font-normal">
            Institutional Research Dossier synthesized by FinPilot Multi-Agent Architecture
          </p>
        </div>

        <div className="flex items-center flex-wrap gap-3">
          <div className={`px-4 py-2 rounded-xl border text-sm font-bold flex items-center space-x-2 shadow-sm ${confBadgeColor}`}>
            <span>Confidence:</span>
            <span className="font-extrabold">{conf}</span>
          </div>

          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="inline-flex items-center px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-sm font-semibold transition-colors shadow-sm"
          >
            <Download className="w-4 h-4 mr-1.5 text-slate-500" />
            <span>Export .md</span>
          </button>

          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center px-4 py-2 rounded-xl bg-[#047857] hover:bg-[#065f46] text-white text-sm font-semibold transition-colors shadow-sm"
            >
              <span>+ New Analysis</span>
            </button>
          )}
        </div>
      </div>

      {/* Agent Pipeline Summary Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3.5 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
            <span>🤖</span>
            <span>Multi-Agent Execution Telemetry</span>
          </h3>
          <span className="text-xs sm:text-sm text-slate-500 font-medium">5 Specialists + Chief Strategist</span>
        </div>

        <div className="divide-y divide-slate-100">
          {(report.agent_statuses || []).map((ag, idx) => {
            const icon = AGENT_ICONS[ag.name] || '🔄';
            const isCompleted = ag.status === 'completed';
            const isPartial = ag.status === 'partial';

            return (
              <div key={idx} className="py-3 flex items-center justify-between text-sm gap-4">
                <div className="flex items-center space-x-3 min-w-[220px]">
                  <span className="text-lg">{icon}</span>
                  <span className="font-bold text-slate-900 text-sm sm:text-base">{ag.name}</span>
                </div>

                <div className="flex-1 text-slate-600 text-xs sm:text-sm truncate">
                  {ag.summary}
                </div>

                <div>
                  {isCompleted ? (
                    <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold shadow-sm">
                      ✓ Done
                    </span>
                  ) : isPartial ? (
                    <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold shadow-sm">
                      ◐ Partial
                    </span>
                  ) : (
                    <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold shadow-sm">
                      ✕ Failed
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="border-b-2 border-slate-200 flex items-center space-x-2 overflow-x-auto no-scrollbar pt-2">
        {tabs.map((tab, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveTab(idx)}
            className={`px-5 py-3 text-sm sm:text-base font-bold rounded-t-xl transition-all flex items-center whitespace-nowrap ${
              activeTab === idx
                ? 'bg-white text-blue-600 border-2 border-b-0 border-slate-200 shadow-sm relative -mb-[2px]'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content Panels */}
      <div className="bg-white border-2 border-slate-200 rounded-b-2xl rounded-tr-2xl p-6 sm:p-10 space-y-8 shadow-sm">
        {/* Tab 0: Summary */}
        {activeTab === 0 && (
          <div className="space-y-8">
            {report.investor_profile && (
              <div className="p-6 rounded-2xl bg-blue-50/40 border border-blue-100 space-y-2">
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-600 flex items-center gap-1.5">
                  <span>📌</span>
                  <span>Investor Mandate</span>
                </span>
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                  {report.investor_profile}
                </p>
              </div>
            )}

            <div className="space-y-3">
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500">
                Executive Summary
              </span>
              <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 text-base sm:text-lg text-slate-800 leading-relaxed font-normal whitespace-pre-line shadow-sm">
                {report.executive_summary}
              </div>
            </div>

            {report.key_metrics && Object.keys(report.key_metrics).length > 0 && (
              <div className="space-y-4">
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500">
                  Verified Key Metrics (yfinance)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {Object.entries(report.key_metrics).map(([key, val]) => (
                    <div
                      key={key}
                      className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 flex flex-col justify-between shadow-sm transition-all hover:shadow-md"
                    >
                      <span className="text-xs sm:text-sm text-slate-500 font-semibold uppercase tracking-wider">
                        {key}
                      </span>
                      <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 font-mono tracking-tight">
                        {val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {report.data_availability && (
              <div className="text-xs sm:text-sm text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <span className="font-bold text-slate-800">Data Availability: </span>
                {report.data_availability}
              </div>
            )}
          </div>
        )}

        {/* Tab 1: Technical */}
        {activeTab === 1 && (
          <div className="space-y-5">
            <div className="flex items-center space-x-2.5 text-emerald-600">
              <TrendingUp className="w-6 h-6" />
              <h3 className="text-lg sm:text-xl font-extrabold uppercase tracking-tight text-slate-900">
                Technical Analysis & Momentum Outlook
              </h3>
            </div>
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 text-base sm:text-lg text-slate-800 leading-relaxed whitespace-pre-line shadow-sm">
              {report.technical_outlook || 'No technical analysis available.'}
            </div>
          </div>
        )}

        {/* Tab 2: Fundamental */}
        {activeTab === 2 && (
          <div className="space-y-8">
            <div className="space-y-3">
              <div className="flex items-center space-x-2.5 text-sky-600">
                <FileSpreadsheet className="w-6 h-6" />
                <h3 className="text-lg sm:text-xl font-extrabold uppercase tracking-tight text-slate-900">
                  Fundamental View & Financial Health
                </h3>
              </div>
              <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 text-base sm:text-lg text-slate-800 leading-relaxed whitespace-pre-line shadow-sm">
                {report.fundamental_view || 'No fundamental analysis available.'}
              </div>
            </div>

            {report.valuation_view && (
              <div className="space-y-3 pt-6 border-t border-slate-100">
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500">
                  Valuation Multiples & DCF Context
                </h4>
                <div className="p-6 sm:p-8 rounded-2xl bg-slate-50/80 border border-slate-200 text-base sm:text-lg text-slate-800 leading-relaxed whitespace-pre-line">
                  {report.valuation_view}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: News & Sentiment */}
        {activeTab === 3 && (
          <div className="space-y-8">
            <div className="space-y-3">
              <div className="flex items-center space-x-2.5 text-amber-600">
                <Newspaper className="w-6 h-6" />
                <h3 className="text-lg sm:text-xl font-extrabold uppercase tracking-tight text-slate-900">
                  News Sentiment & Market Narrative
                </h3>
              </div>
              <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 text-base sm:text-lg text-slate-800 leading-relaxed whitespace-pre-line shadow-sm">
                {report.news_sentiment || 'No news sentiment available.'}
              </div>
            </div>

            {report.sources && report.sources.length > 0 && (
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-600">
                  Data Sources Actually Referenced
                </span>
                <ul className="space-y-2 text-sm sm:text-base text-slate-700 list-disc list-inside">
                  {report.sources.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Risk */}
        {activeTab === 4 && (
          <div className="space-y-5">
            <div className="flex items-center space-x-2.5 text-rose-600">
              <ShieldAlert className="w-6 h-6" />
              <h3 className="text-lg sm:text-xl font-extrabold uppercase tracking-tight text-slate-900">
                Institutional Risk Register & Sensitivities
              </h3>
            </div>
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 text-base sm:text-lg text-slate-800 leading-relaxed whitespace-pre-line shadow-sm">
              {report.risk_assessment || 'No risk assessment available.'}
            </div>
          </div>
        )}

        {/* Tab 5: Verdict */}
        {activeTab === 5 && (
          <div className="space-y-8">
            <div className="space-y-3">
              <div className="flex items-center space-x-2.5 text-blue-600">
                <Award className="w-6 h-6" />
                <h3 className="text-lg sm:text-xl font-extrabold uppercase tracking-tight text-slate-900">
                  Final Synthesis & Verdict
                </h3>
              </div>
              <div className="p-6 sm:p-8 rounded-2xl bg-blue-50/50 border border-blue-200 text-base sm:text-xl text-slate-900 leading-relaxed font-medium whitespace-pre-line shadow-sm">
                {report.final_verdict || 'No verdict available.'}
              </div>
            </div>

            {report.scenario_analysis && (
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500">
                  Scenario Analysis (Base / Bull / Bear)
                </h4>
                <div className="p-6 sm:p-8 rounded-2xl bg-slate-50/80 border border-slate-200 text-base sm:text-lg text-slate-800 leading-relaxed whitespace-pre-line">
                  {report.scenario_analysis}
                </div>
              </div>
            )}

            {report.catalysts_to_watch && (
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500">
                  Catalysts to Watch & Invalidation Triggers
                </h4>
                <div className="p-6 sm:p-8 rounded-2xl bg-slate-50/80 border border-slate-200 text-base sm:text-lg text-slate-800 leading-relaxed whitespace-pre-line">
                  {report.catalysts_to_watch}
                </div>
              </div>
            )}

            <div className="text-xs sm:text-sm text-slate-400 italic pt-2 border-t border-slate-100">
              {report.disclaimer ||
                'This report is for informational purposes only and does not constitute financial advice.'}
            </div>
          </div>
        )}

        {/* Tab 6: Full Report & Specialist Briefs */}
        {activeTab === 6 && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Structured Research Note (Markdown)
                </h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  Complete raw markdown output compiled by the Synthesis Agent
                </p>
              </div>

              <button
                type="button"
                onClick={handleDownloadMarkdown}
                className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold text-sm transition-colors shadow-sm self-start sm:self-auto"
              >
                <Download className="w-4 h-4 mr-2" />
                <span>Download Report (.md)</span>
              </button>
            </div>

            <pre className="p-6 sm:p-8 rounded-2xl bg-[#0b1528] border border-[#1e293b] text-slate-100 font-mono text-sm sm:text-[15px] overflow-x-auto whitespace-pre-wrap max-h-[600px] leading-relaxed shadow-lg">
              {report.raw_markdown || 'No markdown output generated.'}
            </pre>

            {report.research_briefs && Object.keys(report.research_briefs).length > 0 && (
              <div className="space-y-4 pt-6 border-t border-slate-100">
                <h4 className="text-sm sm:text-base font-bold uppercase tracking-wider text-slate-600">
                  🔬 Raw Specialist Analyst Briefs
                </h4>
                <div className="space-y-3">
                  {Object.entries(report.research_briefs).map(([name, brief]) => {
                    const isOpen = Boolean(expandedBriefs[name]);
                    return (
                      <div
                        key={name}
                        className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm"
                      >
                        <button
                          type="button"
                          onClick={() => toggleBrief(name)}
                          className="w-full px-5 py-4 text-left flex items-center justify-between text-sm sm:text-base font-bold text-slate-800 hover:bg-slate-50 transition-colors"
                        >
                          <span className="flex items-center space-x-2.5">
                            <span className="text-lg">{AGENT_ICONS[name] || '🔬'}</span>
                            <span>{name}</span>
                          </span>
                          {isOpen ? (
                            <ChevronDown className="w-5 h-5 text-slate-500" />
                          ) : (
                            <ChevronRight className="w-5 h-5 text-slate-500" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="p-6 border-t border-slate-200 text-sm sm:text-base text-slate-800 leading-relaxed whitespace-pre-line bg-slate-50">
                            {brief}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
