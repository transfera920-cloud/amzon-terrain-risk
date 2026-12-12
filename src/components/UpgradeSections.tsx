import React from 'react';
const linkCls='text-emerald-400 hover:text-emerald-300 underline underline-offset-2';
export const SummaryField: React.FC=()=>(
<section aria-label="本章重點速覽" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-3">本章重點速覽</h2>
<p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">登山地形風險看公式：地形 × 天候 × 人員。過危險地形先看拉點與踩點、有沒有地方架設繩索；不必要的拉繩與錯誤使用登山杖，會讓重心不對、反而更危險。安全感不等於安全。</p>
<ul className="space-y-2 text-sm text-slate-300 leading-relaxed mb-5">
<li>新手先記：三點固定、重心貼近山壁、不搶快、不僵住拉繩。</li>
<li>下雨後碎石、泥土、岩面都變滑，同一段地形風險完全不同。</li>
<li>連領隊都過不去，就全隊撤退，不硬過。</li>
</ul>
<h3 className="font-bold text-slate-100 mb-3">領隊現場：重心不對，拉繩也救不了</h3>
<div className="grid md:grid-cols-3 gap-4">
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">不必要的拉繩</h4><p className="text-sm text-slate-300 leading-relaxed">隊員過危險地形最常犯的錯，是不必要的拉繩與錯誤使用登山杖，導致重心不對。為了安全感拉繩，身體反而離開山壁，操作非常不安全。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">先看拉點與踩點</h4><p className="text-sm text-slate-300 leading-relaxed">判斷一段地形能不能過，第一眼看拉點與踩點，以及有沒有地方架設繩索。沒有可靠支點、不能確保，就不要讓隊員硬過。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">連我都過不去就撤退</h4><p className="text-sm text-slate-300 leading-relaxed">什麼情況直接叫全隊撤退？連我都過不去的時候。領隊過不去，隊員更不該過，回家比登頂重要。</p></div>
</div>
</div>
</section>);
const FAQS:{q:string;a:React.ReactNode}[]=[
{q:'什麼地形最危險？新手要特別注意什麼？',a:<>瘦稜、斷崖、碎石坡、濕滑岩面與崩塌地最危險。新手先記三點固定、重心貼近山壁、不必要的拉繩反而讓重心不對。延伸閱讀：<a className={linkCls} href="/chapter38/">安全感陷阱</a>。</>},
{q:'碎石坡怎麼走才安全？',a:<>小步、重心低、踩穩再移重心，隊伍拉開距離避免落石，雨後更滑更要保守。</>},
{q:'遇到瘦稜或斷崖該怎麼辦？',a:<>先看拉點與踩點、有沒有地方架設繩索，不能確保就改道或撤退。不要為了安全感亂拉繩。</>},
{q:'下雨後地形風險會怎麼變？',a:<>碎石、泥土、岩面、樹根都變滑，溪水暴漲，同一段地形風險完全不同。地形 × 天候 × 人員要重新評估。延伸閱讀：<a className={linkCls} href="/chapter19/">溪水橫渡安全</a>、<a className={linkCls} href="/chapter04/">登山氣象判讀</a>。</>},
{q:'什麼情況應該直接撤退？',a:<>連領隊都過不去、沒有可靠拉點踩點、不能架繩確保、天候系統性變壞，就全隊撤退。</>},
{q:'地圖上看起來陡的地方，現場怎麼判斷？',a:<>等高線密代表陡，現場再看拉點、踩點、落差與撤退空間。延伸閱讀：<a className={linkCls} href="/chapter03/">登山地圖與導航</a>。</>},
{q:'登山杖過地形要收起來嗎？',a:<>需要手拉繩、攀爬或重心貼壁時，登山杖錯誤使用會讓重心不對，該收就收。延伸閱讀：<a className={linkCls} href="/chapter37/">上下坡技巧</a>。</>},
];
export const FaqAuthor: React.FC=()=>(
<section aria-label="常見問題與作者" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-4">登山地形風險常見問題</h2>
<div className="space-y-5 mb-8">{FAQS.map(f=>(<div key={f.q}><h3 className="font-bold text-slate-100 mb-1.5">{f.q}</h3><p className="text-sm text-slate-300 leading-relaxed">{f.a}</p></div>))}</div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-5">
<h2 className="text-lg font-bold text-slate-100 mb-3">作者與延伸閱讀</h2>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章由亞馬遜國家山岳協會領隊林裕彥整理，超過 10 年帶隊經驗，百岳不重複完登 3 次。山域嚮導專業人員證書：運動部全民運動署核發，證書編號 114TG040046，有效期限至民國 118 年 10 月 30 日。基本救命術（BLS）：中華民國紅十字會訓練認證。野外進階急救訓練（WAFA）：台灣野外地區緊急救護協會頒發，證書編號 WAFA115026，有效期限至民國 118 年 3 月 24 日。</p>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章參照官方來源包括國家公園署入園規定、警政署入山申請、中央氣象署氣象預報與消防署山域救援資訊。法規、路況與天氣請一律以主管機關最新公告為準。最後更新：2026 年 12 月，適用範圍：台灣中高海拔山區。</p>
<p className="text-sm text-slate-300 leading-relaxed">延伸閱讀：<a className={linkCls} href="/intro">登山入門教學</a>、<a className={linkCls} href="/chapter03/">登山地圖與導航</a>、<a className={linkCls} href="/chapter09/">登山風險管理</a>、<a className={linkCls} href="/chapter19/">溪水橫渡安全</a>、<a className={linkCls} href="/chapter37/">上下坡技巧</a>、<a className={linkCls} href="/chapter38/">安全感陷阱</a>。</p>
</div>
</div>
</section>);
