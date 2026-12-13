import React from 'react';
const linkCls='text-emerald-400 hover:text-emerald-300 underline underline-offset-2';
export const SummaryField: React.FC=()=>(
<section aria-label="本章重點速覽" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-3">本章重點速覽</h2>
<p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">登山風險管理用瑞士乳酪模型看事故：多層防護各自有漏洞，漏洞連成一線事故才穿透。FMEA 先找出失效模式與影響，行前就建立停損機制，不要等警訊疊滿才處理。</p>
<ul className="space-y-2 text-sm text-slate-300 leading-relaxed mb-5">
<li>新手先記：裝備、天氣、路線、隊員、判斷，每一層都要有備援。</li>
<li>風險最高的是沒有一起爬過山的隊員，不了解新隊員就是最大漏洞。</li>
<li>防線最常先破的是隊員，不是裝備。</li>
</ul>
<h3 className="font-bold text-slate-100 mb-3">領隊現場：最大的漏洞是新隊員</h3>
<div className="grid md:grid-cols-3 gap-4">
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">沒一起爬過的隊員</h4><p className="text-sm text-slate-300 leading-relaxed">一趟行程風險最高的，是沒有一起爬過山的隊員。不知道他的體能、反應、配合度與高山適應，所有規劃都是猜的。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">不了解就是警訊</h4><p className="text-sm text-slate-300 leading-relaxed">事故發生前被忽略的警訊，常常就是不了解新隊員。聊天就知道程度，先小山試走、看一個月運動統計，不要直接帶上高山。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">隊員先破防線</h4><p className="text-sm text-slate-300 leading-relaxed">裝備、天氣、隊員、判斷四道防線，最常先破的是隊員。團隊配合度與主動回報，比裝備品牌重要。</p></div>
</div>
</div>
</section>);
const FAQS:{q:string;a:React.ReactNode}[]=[
{q:'登山風險管理是什麼？',a:<>行前辨識風險、建立多層防護與停損機制，事故前就切斷漏洞連線。瑞士乳酪模型看防線，FMEA 看失效模式與影響。</>},
{q:'瑞士乳酪模型怎麼用在登山？',a:<>裝備、天氣、路線、隊員、判斷各自有漏洞，漏洞連成一線事故穿透。每一層補備援，任何一層擋住就不會出事。</>},
{q:'FMEA 是什麼？登山怎麼用？',a:<>失效模式與影響分析：先列出可能失效、發生機率與嚴重度，優先處理高風險項目，例如手機沒電、隊員高反、天氣變壞。</>},
{q:'一趟行程風險最高的是什麼？',a:<>沒有一起爬過山的隊員。不了解新隊員的體能、配合度與高山適應，是最大漏洞，先小山試走再上高山。延伸閱讀：<a className={linkCls} href="/chapter08/">登山隊伍管理</a>。</>},
{q:'什麼情況要啟動停損撤退？',a:<>警訊疊加、天候系統性變壞、隊員異常、逾折返點就停損。走不動原因不明以高山症論定立即救援。延伸閱讀：<a className={linkCls} href="/chapter23/">登山留守人</a>。</>},
{q:'新手怎麼降低登山風險？',a:<>跟有經驗領隊、選適合路線、查天氣、裝備檢查、留守保險、不舒服主動說。延伸閱讀：<a className={linkCls} href="/intro">登山入門教學</a>、<a className={linkCls} href="/chapter38/">安全感陷阱</a>。</>},
];
export const FaqAuthor: React.FC=()=>(
<section aria-label="常見問題與參考來源" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-4">登山風險管理常見問題</h2>
<div className="space-y-3 mb-8">{FAQS.map(f=>(<details key={f.q} className="border border-slate-800 rounded-xl bg-slate-950/50 px-4 py-3"><summary className="cursor-pointer"><h3 className="inline font-bold text-slate-100">{f.q}</h3></summary><p className="mt-2 text-sm text-slate-300 leading-relaxed">{f.a}</p></details>))}</div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-5">
<h2 className="text-lg font-bold text-slate-100 mb-3">參考來源與延伸閱讀</h2>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章參照官方來源包括國家公園署入園規定、警政署入山申請、中央氣象署氣象預報與消防署山域救援資訊。法規、路況與天氣請一律以主管機關最新公告為準。適用範圍：台灣中高海拔山區。</p>
<p className="text-sm text-slate-300 leading-relaxed">延伸閱讀：<a className={linkCls} href="/intro">登山入門教學</a>、<a className={linkCls} href="/chapter05/">登山地形風險</a>、<a className={linkCls} href="/chapter08/">登山隊伍管理</a>、<a className={linkCls} href="/chapter23/">登山留守人</a>、<a className={linkCls} href="/chapter38/">安全感陷阱</a>、<a className={linkCls} href="/chapter43/">登山行程的安全餘裕</a>。</p>
</div>
</div>
</section>);
