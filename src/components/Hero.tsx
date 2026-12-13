import React from 'react';
import { Diagram01Overview } from './diagrams/Diagram01Overview';
import { Shield } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-8 pb-12 overflow-hidden border-b border-slate-800/80 bg-gradient-to-b from-slate-900/60 via-slate-950 to-slate-950">
      {/* Native SVG Topographic Mountain Contour Lines in Background */}
      <div className="absolute inset-0 pointer-events-none opacity-15">
        <svg
          className="w-full h-full"
          viewBox="0 0 1200 600"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Subtle Contour elevation lines */}
          <path
            d="M 0 150 Q 300 80, 600 180 T 1200 120"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="1.5"
          />
          <path
            d="M 0 250 Q 350 160, 700 280 T 1200 200"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="1.2"
          />
          <path
            d="M 0 350 Q 400 240, 800 380 T 1200 300"
            fill="none"
            stroke="#64748b"
            strokeWidth="1"
          />
          <path
            d="M 0 450 Q 450 320, 900 480 T 1200 400"
            fill="none"
            stroke="#64748b"
            strokeWidth="0.8"
          />
          {/* Stylized Mountain Ridge Silhouette in native SVG */}
          <polygon
            points="0,600 180,320 320,410 520,240 680,370 860,190 1020,310 1200,210 1200,600"
            fill="#0f172a"
            opacity="0.3"
          />
        </svg>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sole H1 of the entire page */}
        <h1 className="text-3xl sm:text-5xl font-black text-slate-100 tracking-tight leading-tight sm:leading-none mb-4">
          登山風險管理
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl font-medium text-slate-300 mb-6 max-w-3xl leading-relaxed">
          從風險辨識到決策管理，建立安全登山的系統方法。
        </p>

        {/* 作者與更新日期 */}
        <div className="mb-8 text-sm text-slate-300">
          <p className="mb-2">林裕彥（亞馬遜國家山岳協會領隊）整理｜更新日期：<time dateTime="2026-12-13">2026-12-13</time></p>
          <details className="border border-slate-800 rounded-xl bg-slate-900/60 px-4 py-3">
            <summary className="cursor-pointer font-semibold text-amber-400">作者經歷與資格</summary>
            <div className="mt-3 space-y-2 leading-relaxed">
              <p>本專區由亞馬遜國家山岳協會領隊林裕彥整理。</p>
              <p>林裕彥擁有超過 10 年的登山帶隊經驗，帶隊路線涵蓋入門百岳、進階百岳、百岳長程縱走，以及多條高難度極端路線與探勘路線，個人百岳不重複完登次數達 3 次。</p>
              <p>專業資格與訓練包括：</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>山域嚮導專業人員證書：運動部全民運動署核發，證書編號 114TG040046，有效期限至民國 118 年 10 月 30 日。</li>
                <li>基本救命術（BLS）：中華民國紅十字會訓練認證。</li>
                <li>野外進階急救訓練（WAFA）：台灣野外地區緊急救護協會頒發，證書編號 WAFA115026，有效期限至民國 118 年 3 月 24 日。</li>
              </ul>
              <p>本專區內容結合多年實際帶隊經驗、山域安全管理、路線實務與專業訓練，提供登山知識、風險辨識及安全管理等資訊，作為山友規劃行程與提升登山能力的參考。</p>
            </div>
          </details>
        </div>

        {/* Core Philosophy Callout Box */}
        <div className="p-4 sm:p-5 bg-amber-500/10 border-l-4 border-amber-500 rounded-r-xl mb-8">
          <div className="flex items-start gap-3">
            <Shield className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                核心理念
              </div>
              <p className="text-base sm:text-lg font-semibold text-amber-200 leading-snug">
                安全不是沒有風險，而是知道風險在哪裡，並提前做好管理。
              </p>
            </div>
          </div>
        </div>

        {/* SVG 01 Embedded in Hero */}
        <Diagram01Overview />
      </div>
    </section>
  );
};
