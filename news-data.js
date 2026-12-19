// news-data.js — 首頁與 Insights 頁「News」新聞卡片的資料 (英文、中文、日文、韓文版本共用)
//
// ===== 欄位說明 =====
// title       標題 (英文)
// date        顯示日期，格式 'APRIL 2026' (英文月份 + 年)；新的放最上面
//             中文 / 日文 / 韓文版會自動轉成「2026 年 4 月」「2026年4月」「2026년 4월」
// desc        一句話摘要 (英文)
// link        原始新聞稿網址 (外部連結)；沒有就寫 '#'
// isExternal  link 是外部網址時填 true
// 卡片上方的圖 (二選一)：
//   image     照片路徑，例如 'assets/images/news/2026-12-example/cover.jpg' (建議 1200×630)
//   imageAlt  照片說明 (給看不到圖的人與 Google)
//   或 imgText + imgStyle  沒有照片時顯示的文字色塊 (公司名稱，各語言共用)
// 其他語言 (選填，沒填就顯示英文)：
//   zh / ja / ko: { title: '...', desc: '...' }
// 若要把整篇新聞稿放在自己網站上 (選填)：
//   slug      網址代號，英文小寫、數字和 -，網址會是 perspective.html?n=這個代號
//   body      內文，寫法和 perspectives-data.js 一樣 (Markdown)
//             內文插圖：獨立一行寫 ![圖片說明](assets/images/news/資料夾/圖檔.jpg)
//   有 body 時卡片會連到站內頁面，頁尾自動附上 link 原文連結。
//
// 草稿與範本放在 DOUBLEU 共用雲端硬碟「Company info／網站投稿」，詳見裡面的「使用說明.docx」。

const newsData = [

    {
        title: "TSMC Selects Brazos County, Texas for $22.6B Chip Campus",
        date: "DEC 2026",
        desc: "About $261.5M in state grants back TSMC's new semiconductor campus and 2,099 jobs in Brazos County.",
        zh: { title: "台積電選定德州 Brazos County 興建 226 億美元晶片園區", desc: "德州政府提供約 2.615 億美元補助，支持台積電新半導體園區與 2,099 個工作機會。" },
        ja: { title: "TSMC、テキサス州ブラゾス郡に226億ドルの半導体キャンパスを建設", desc: "テキサス州が約2億6,150万ドルの助成で、新キャンパスと2,099人の雇用創出を支援します。" },
        ko: { title: "TSMC, 텍사스 브라조스 카운티에 226억 달러 규모 반도체 캠퍼스 건설", desc: "텍사스주가 약 2억 6,150만 달러의 보조금으로 신규 캠퍼스와 2,099개 일자리 창출을 지원합니다." },
        link: "https://gov.texas.gov/news/post/governor-abbott-announces-tsmc-expansion-in-brazos-county",
        imgText: "TSMC · Brazos County, TX",
        imgStyle: "background: linear-gradient(135deg, #e60012, #8a0010);",
        isExternal: true
    },
    {
        title: "BeammWave and Alpha Networks Enter Next Phase of Cooperation",
        date: "NOV 2026",
        desc: "MoU for a joint architecture study on digital beamforming in next-gen Fixed Wireless Access CPE for a major mobile operator.",
        zh: { title: "BeammWave 與明泰科技進入下一階段合作", desc: "雙方簽署 MoU，為大型行動網路業者共同研究次世代固定無線接取 (FWA) CPE 的數位波束成形架構。" },
        ja: { title: "BeammWaveとAlpha Networks、協業の次のフェーズへ", desc: "大手移動体通信事業者向けに、次世代固定無線アクセス（FWA）CPEへのデジタルビームフォーミング導入を検討するアーキテクチャ共同検討のMoUを締結。" },
        ko: { title: "BeammWave와 Alpha Networks, 다음 단계 협력 돌입", desc: "대형 이동통신사업자용 차세대 고정 무선 접속(FWA) CPE에 디지털 빔포밍을 적용하기 위한 아키텍처 공동 연구 MoU 체결." },
        link: "https://beammwave.com/press-release/beammwave-and-alpha-networks-enter-next-phase-of-cooperation-on-digital-beamforming-for-fixed-wireless-access/",
        imgText: "BEAMMWAVE & ALPHANETWORKS",
        imgStyle: "background: linear-gradient(135deg, #812b77, #2b1a4a);",
        isExternal: true
    },
    {
        title: "LITEON Awarded $3.5M Texas Enterprise Fund Grant for McKinney Campus",
        date: "JULY 2026",
        desc: "State grant supports LITEON's North American headquarters and manufacturing campus in McKinney, Texas.",
        zh: { title: "光寶獲德州企業基金 350 萬美元補助，於 McKinney 設立園區", desc: "州政府補助將支持光寶在德州 McKinney 設立北美總部與製造園區。" },
        ja: { title: "LITEON、マッキニーのキャンパスでテキサス企業基金から350万ドルの助成を獲得", desc: "テキサス州マッキニーに設ける北米本社と製造拠点を州の助成が支援します。" },
        ko: { title: "LITEON, 맥키니 캠퍼스로 텍사스 기업 기금 350만 달러 지원 확보", desc: "텍사스주 맥키니에 들어설 북미 본사 및 제조 캠퍼스를 주정부 보조금이 지원합니다." },
        link: "https://gov.texas.gov/news/post/governor-abbott-announces-liteon-expansion-in-mckinney",
        imgText: "LITEON · McKinney, TX",
        imgStyle: "background: linear-gradient(135deg, #0068b7, #003b7a);",
        isExternal: true
    },
    {
        title: "GIGABYTE and Fabric8Labs Deepen Liquid Cooling Collaboration",
        date: "JULY 2026",
        desc: "ECAM cold plates debut in Giga Computing's AMD Instinct™ MI355X GPU servers.",
        zh: { title: "技嘉與 Fabric8Labs 深化液冷合作", desc: "ECAM 冷板首度導入技嘉 AMD Instinct™ MI355X GPU 伺服器。" },
        ja: { title: "GIGABYTEとFabric8Labs、液冷分野での協業を強化", desc: "ECAMコールドプレートが、Giga ComputingのAMD Instinct™ MI355X搭載GPUサーバーに初採用。" },
        ko: { title: "GIGABYTE와 Fabric8Labs, 액체 냉각 협력 강화", desc: "ECAM 콜드 플레이트, Giga Computing의 AMD Instinct™ MI355X GPU 서버에 첫 탑재." },
        link: "https://www.gigacomputing.com/en/news-detail/085/",
        imgText: "GIGABYTE & FABRIC8LABS",
        imgStyle: "background: linear-gradient(135deg, #0b2545, #e8772e);",
        isExternal: true
    },
    {
        title: "AOI Awarded $20.9M Texas Semiconductor Innovation Fund Grant",
        date: "APRIL 2026",
        desc: "Grant to advance semiconductor manufacturing in Sugar Land, Texas.",
        zh: { title: "AOI 獲德州半導體創新基金 2,090 萬美元補助", desc: "補助將用於推進德州糖城 (Sugar Land) 的半導體製造。" },
        ja: { title: "AOI、テキサス半導体イノベーション基金から2,090万ドルの助成を獲得", desc: "テキサス州シュガーランドにおける半導体製造の強化に充てられます。" },
        ko: { title: "AOI, 텍사스 반도체 혁신 기금 2,090만 달러 지원 확보", desc: "텍사스주 슈거랜드의 반도체 제조 역량 강화에 활용될 예정입니다." },
        link: "https://investors.ao-inc.com/news-releases/news-release-details/aoi-awarded-209m-texas-semiconductor-innovation-fund-grant",
        imgText: "AOI Awarded $20.9M From TSIF",
        imgStyle: "background: linear-gradient(135deg, #003366, #0066cc);",
        isExternal: true
    },
    {
        title: "Williamson County Approves Incentives for Pegatron Factory in Georgetown",
        date: "JAN 2026",
        desc: "A 10-year, 30% tax abatement supports Pegatron's first U.S. factory in Georgetown, Texas.",
        zh: { title: "Williamson County 核准和碩 Georgetown 工廠獎勵方案", desc: "10 年、30% 的稅務減免，支持和碩在德州 Georgetown 設立首座美國工廠。" },
        ja: { title: "ウィリアムソン郡、ジョージタウンのPegatron工場への優遇措置を承認", desc: "10年間・30%の税減免で、テキサス州ジョージタウンに建設するPegatron初の米国工場を支援します。" },
        ko: { title: "윌리엄슨 카운티, 조지타운 Pegatron 공장 인센티브 승인", desc: "10년간 30% 세금 감면으로 텍사스주 조지타운에 들어설 Pegatron의 첫 미국 공장을 지원합니다." },
        link: "https://www.wilcotx.gov/CivicAlerts.aspx?AID=729",
        imgText: "PEGATRON · Georgetown, TX",
        imgStyle: "background: linear-gradient(135deg, #2b3a55, #101828);",
        isExternal: true
    },
    {
        title: "Compal Signs Economic Development Agreement with Taylor, Texas",
        date: "DEC 2025",
        desc: "Compal commits at least $200M and 750 jobs to a new advanced manufacturing facility in Taylor, Texas.",
        zh: { title: "仁寶與德州 Taylor 市簽署經濟發展協議", desc: "仁寶承諾投資至少 2 億美元、創造 750 個工作機會，在德州 Taylor 設立先進製造廠。" },
        ja: { title: "Compal、テキサス州テイラー市と経済開発協定を締結", desc: "テイラーの新たな先進製造拠点に2億ドル以上を投資し、750人以上の雇用を創出します。" },
        ko: { title: "Compal, 텍사스주 테일러시와 경제개발 협약 체결", desc: "테일러의 신규 첨단 제조 시설에 최소 2억 달러를 투자하고 750개 이상의 일자리를 창출합니다." },
        link: "https://texasedc.org/news/member-news/2025-12-18/1766093488",
        imgText: "COMPAL · Taylor, TX",
        imgStyle: "background: linear-gradient(135deg, #7ab929, #3f7f1d);",
        isExternal: true
    },
    {
        title: "Fort Worth Approves Tax Abatements for Wistron AI Manufacturing Plants",
        date: "JUNE 2025",
        desc: "Fort Worth approves 10-year tax abatements for Wistron's two-site AI manufacturing project at AllianceTexas.",
        zh: { title: "Fort Worth 市核准緯創 AI 製造廠稅務減免", desc: "Fort Worth 市核准 10 年期稅務減免，支持緯創在 AllianceTexas 的兩座 AI 製造廠。" },
        ja: { title: "フォートワース市、WistronのAI製造工場への税減免を承認", desc: "AllianceTexasに建設するWistronの2拠点のAI製造プロジェクトに、10年間の税減免を承認しました。" },
        ko: { title: "포트워스시, Wistron AI 제조 공장 세금 감면 승인", desc: "AllianceTexas에 들어설 Wistron의 두 곳 AI 제조 프로젝트에 10년간 세금 감면을 승인했습니다." },
        link: "https://communityimpact.com/dallas-fort-worth/keller-roanoke-northeast-fort-worth/development/2025/06/25/fort-worth-city-council-approves-tax-abatement-for-possible-electronic-manufacturing-plants",
        imgText: "WISTRON · Fort Worth, TX",
        imgStyle: "background: linear-gradient(135deg, #00573f, #002a1f);",
        isExternal: true
    },
    {
        title: "AlixLabs to Demonstrate APS™ on 300mm UMC Wafers",
        date: "APRIL 2025",
        desc: "Demonstration at the 2025 CMC Conference.",
        zh: { title: "AlixLabs 於聯電 300mm 晶圓展示 APS™ 技術", desc: "於 2025 年 CMC Conference 發表展示成果。" },
        ja: { title: "AlixLabs、UMCの300mmウェーハでAPS™を実証", desc: "2025年のCMC Conferenceで発表。" },
        ko: { title: "AlixLabs, UMC 300mm 웨이퍼에서 APS™ 시연", desc: "2025 CMC Conference에서 발표." },
        link: "https://www.alixlabs.com/2025/04/10/alixlabs-to-demonstrate-aps-on-300-millimeter-umc-wafers-at-the-2025-cmc-conference/",
        imgText: "ALIXLABS & UMC",
        imgStyle: "background:#cc272f;",
        isExternal: true
    },
    {
        title: "KULR Awarded $6.7M by Texas Space Commission",
        date: "APRIL 2025",
        desc: "Funding to advance the cold temperature battery platform.",
        zh: { title: "KULR 獲德州太空委員會 670 萬美元補助", desc: "資金將用於推進低溫電池平台的開發。" },
        ja: { title: "KULR、テキサス宇宙委員会から670万ドルの助成を獲得", desc: "低温環境向けバッテリープラットフォームの開発を推進します。" },
        ko: { title: "KULR, 텍사스 우주위원회로부터 670만 달러 지원 확보", desc: "저온 배터리 플랫폼 개발을 가속화하기 위한 자금입니다." },
        link: "https://kulr.ai/kulr-awarded-6-7m-by-texas-space-commission-to-advance-cold-temperature-kulr-one-space-battery-platform/",
        imgText: "KULR Awarded $6.7M from TSC",
        imgStyle: "background:linear-gradient(135deg,#1073a4,#E0C7F0);",
        isExternal: true
    },
    {
        title: "Beammwave and Alpha Networks Agreement",
        date: "NOV 2024",
        desc: "Joint pre-study for next-generation Fixed Wireless Access products.",
        zh: { title: "BeammWave 與明泰科技簽署合作協議", desc: "雙方將共同進行次世代固定無線接取 (FWA) 產品的前期研究。" },
        ja: { title: "BeammWaveとAlpha Networksが協業契約を締結", desc: "次世代固定無線アクセス（FWA）製品の共同事前調査を実施します。" },
        ko: { title: "BeammWave와 Alpha Networks, 협력 계약 체결", desc: "차세대 고정 무선 접속(FWA) 제품에 대한 공동 사전 연구를 진행합니다." },
        link: "https://beammwave.com/press-release/beammwave-and-alpha-networks-enters-into-an-agreement-to-do-a-joint-pre-study-for-the-next-generation-fixed-wireless-access-products/",
        imgText: "BEAMMWAVE & ALPHANETWORKS",
        imgStyle: "background:#812b77;",
        isExternal: true
    },
    {
        title: "Future Strategic Initiatives",
        date: "IN THE PIPELINE",
        desc: "We are actively cultivating new partnerships across semiconductor and IoT value chains.",
        zh: { title: "未來策略佈局", desc: "我們正積極在半導體與物聯網價值鏈中拓展新的合作夥伴。" },
        ja: { title: "今後の戦略的取り組み", desc: "半導体およびIoTのバリューチェーン全体で、新たなパートナーシップの構築を積極的に進めています。" },
        ko: { title: "향후 전략적 이니셔티브", desc: "반도체 및 IoT 밸류체인 전반에서 새로운 파트너십을 적극적으로 발굴하고 있습니다." },
        link: "#",
        imgText: "COMING SOON",
        imgStyle: "background:#eee; color:#555;",
        isExternal: false,
        isDisabled: true
    }
];

// ---------- 以下為顯示用程式，一般不需要修改 ----------

// 頁面語言：en / zh / ja / ko (依 <html lang="...">)
// (這個檔案也會被伺服器 functions/perspective.js 載入，那裡沒有 document，所以預設英文)
const NEWS_PAGE_LANG = typeof document !== 'undefined' ? (document.documentElement.lang || 'en').slice(0, 2).toLowerCase() : 'en';
const NEWS_LANG = ['zh', 'ja', 'ko'].includes(NEWS_PAGE_LANG) ? NEWS_PAGE_LANG : 'en';

// 各語言網站的網址前綴 (站內連結用根目錄絕對路徑，避免 .html 轉址)
const NEWS_PREFIX = { en: '', zh: '/zh-tw', ja: '/ja', ko: '/ko' }[NEWS_LANG];

const NEWS_UI = {
    en: { read: 'Read Article', pipeline: 'IN THE PIPELINE', soon: 'COMING SOON' },
    zh: { read: '閱讀全文', pipeline: '籌備中', soon: '敬請期待' },
    ja: { read: '記事を読む', pipeline: '準備中', soon: 'COMING SOON' },
    ko: { read: '기사 보기', pipeline: '준비 중', soon: 'COMING SOON' }
};

function newsEsc(str) {
    return String(str == null ? '' : str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// 站內圖片一律用根目錄路徑，讓 /zh-tw/、/ja/、/ko/ 底下的頁面也找得到
function newsAsset(path) {
    return /^assets\//.test(path || '') ? '/' + path : path;
}

// 取得目前語言的欄位 (沒有翻譯就用英文)
function newsText(item, field) {
    return (item[NEWS_LANG] && item[NEWS_LANG][field]) || item[field];
}

// 'APRIL 2026' → 依語言顯示日期
function newsDate(item, lang = NEWS_LANG) {
    if (item.date === 'IN THE PIPELINE') return NEWS_UI[lang].pipeline;
    const m = String(item.date || '').match(/^([A-Za-z]+)\.?\s+(\d{4})$/);
    if (lang === 'en' || !m) return item.date;
    const month = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'].indexOf(m[1].slice(0, 3).toUpperCase()) + 1;
    if (!month) return item.date;
    return { zh: `${m[2]} 年 ${month} 月`, ja: `${m[2]}年${month}月`, ko: `${m[2]}년 ${month}월` }[lang];
}

// 卡片上方：有照片用照片，沒有就用文字色塊
function newsVisual(item) {
    if (item.image) {
        return `<div class="insight-img has-photo"><img src="${newsEsc(newsAsset(item.image))}" alt="${newsEsc(item.imageAlt || newsText(item, 'title'))}" loading="lazy"></div>`;
    }
    const label = item.imgText === 'COMING SOON' ? NEWS_UI[NEWS_LANG].soon : item.imgText;
    return `<div class="insight-img" style="${newsEsc(item.imgStyle)}"><span>${newsEsc(label)}</span></div>`;
}

/**
 * 渲染新聞卡片
 * @param {string} containerId - 容器的 ID (例如 'home-news-container' 或 'page-news-container')
 * @param {number} limit - 顯示數量 (null 則顯示全部)
 */
function renderNews(containerId, limit = null) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let htmlContent = "";

    // 邏輯：首頁只顯示非 disabled 的前 3 則；Insights 頁面則顯示全部。
    let displayData = limit ? newsData.filter(item => !item.isDisabled).slice(0, limit) : newsData;

    displayData.forEach(item => {
        // 有站內全文 (slug + body) 就連到站內頁面，否則連到原始新聞稿
        const onSite = item.slug && item.body;
        // 外部連結只接受 http(s)，避免 javascript: 之類的網址
        const href = onSite ? `${NEWS_PREFIX}/perspective?n=${encodeURIComponent(item.slug)}`
            : (/^https?:\/\//i.test(item.link || '') ? item.link : '#');
        const isExternal = !onSite && item.isExternal ? 'target="_blank" rel="noopener noreferrer"' : '';
        const body = `
                    <div class="insight-body">
                        <span class="insight-date">${newsEsc(newsDate(item))}</span>
                        <h3 class="insight-title">${newsEsc(newsText(item, 'title'))}</h3>
                        <p class="insight-desc">${newsEsc(newsText(item, 'desc'))}</p>`;

        // 判斷是否為不可點擊狀態
        if (item.isDisabled) {
            htmlContent += `
                <div class="insight-card" style="cursor: default; opacity: 0.8;">
                    ${newsVisual(item)}${body}
                    </div>
                </div>
            `;
        } else {
            htmlContent += `
                <a href="${newsEsc(href)}" ${isExternal} class="insight-card">
                    ${newsVisual(item)}${body}
                        <span class="read-more-btn">${NEWS_UI[NEWS_LANG].read} &rarr;</span>
                    </div>
                </a>
            `;
        }
    });

    container.innerHTML = htmlContent;
}

// 讓伺服器 (Cloudflare Pages Functions) 可以載入這個檔案；在瀏覽器裡這段不會執行
if (typeof module === 'object' && module && module.exports) {
    module.exports = { newsData, newsDate };
}
