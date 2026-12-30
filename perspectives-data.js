// perspectives-data.js — Insights 頁「Perspectives 觀點文章」的資料
//
// ===== 如何新增一篇文章 =====
// 1. 複製下面「範本」那一段 { ... }，貼到 perspectivesData 陣列的最上面 (新文章放最前面)
// 2. 填寫欄位：
//    slug       文章網址代號，只能用英文小寫、數字和 - (例如 'taiwan-odm-supply-chain')
//               文章網址會是 perspective.html?a=這個代號
//    title      標題
//    date       發布日期，格式 'YYYY-MM-DD'
//    category   分類 (例如 'Market Entry'、'Trade Shows'、'Semiconductor')
//    author     作者
//    summary    一到兩句摘要 (會顯示在列表卡片和 Google 搜尋結果)
//    published  true = 公開；false = 草稿，網站上看不到
//    cover      (選填) 封面圖，例如 'assets/images/perspectives/文章代號/cover.jpg' (建議 1200×630)
//               會顯示在文章卡片上方和文章開頭
//    body       內文，用簡單的 Markdown 寫：
//                 ## 大標題        ### 小標題
//                 - 項目符號       1. 編號清單
//                 **粗體**         *斜體*
//                 [連結文字](https://網址)
//                 ![圖片說明](assets/images/perspectives/文章代號/圖片檔名.jpg)
//                   ↑ 圖片要獨立一行；「圖片說明」會顯示在圖片下方
//                 > 引言
//               段落之間空一行。內文前後的 ` 符號不要刪掉，內文裡也不要用 ` 這個符號。
// 3. 存檔後上傳到 GitHub，網站就會自動更新
//
// ===== 範本 (複製這段) =====
// {
//     slug: 'your-article-slug',
//     title: 'Your Article Title',
//     date: '2026-12-01',
//     category: 'Market Entry',
//     author: 'Bert Sie',
//     summary: 'One or two sentences about what readers will learn.',
//     published: true,
//     body: `
// ## First heading
//
// Your first paragraph.
//
// - First point
// - Second point
// `
// },

const perspectivesData = [
    // 新文章貼在這裡
    {
        slug: 'trust-before-business-taiwan',
        title: 'Trust Before Business',
        date: '2026-12-30',
        category: 'Partnerships',
        author: 'Bert Sie',
        summary: "A better chip and a cleaner datasheet won't close a deal in Taiwan on their own. Why trust comes before the order in Taiwan's semiconductor and AI server supply chain, and how overseas chip startups can earn it.",
        published: true,
        body: `
You have a better chip, a clean datasheet, and a benchmark that beats the incumbent. You fly to Taiwan, run five meetings in two days, and head home expecting a follow-up. Weeks later, all you have are polite replies and no next step.

Most founders read that as "no interest." In Taiwan, it usually means something else: "We don’t know you yet."

## Two Markets, Two Playbooks

In the US, business starts with the deal. A strong pitch gets a fast yes or no, and the contract defines the relationship. Trust is assumed until it is broken.

In Taiwan’s ODM, JDM, and server ecosystem, the relationship comes first and the deal follows. Trust is earned before it is given. Adding a new component commits an engineering team for months—and bets that you will still be around when a production line stops. Taiwan’s supply chain is just as data-driven as Silicon Valley, but the data only gets read once they trust the source.

## Why the Stakes Are Higher in the AI Era

Taiwan builds roughly 90% of the world’s AI servers, according to a 2024 statement from Taiwan’s Ministry of Economic Affairs. An AI rack carries an enormous bill of materials, and every new component is a risk the ODM carries for its own customer.

Your part gets designed in only when an engineer inside that ODM is willing to vouch for you. That engineer is your real first customer—and trust is what they are buying.

## Proof in Practice: From Concept to Mass Production in 3 Years

You don’t need a global brand’s purchasing power to win here. You need the right door and the right partner.

One deep-tech startup came to Double U at the concept stage—before it even had a finished product. Instead of guessing at specs in isolation, we introduced them directly to a tier-1 Taiwanese customer. Through that relationship, they:

- Learned the customer’s exact market specs and built a demo around them.
- Leveraged the customer’s resources for their first round of testing.
- Moved smoothly from first-generation design to trial and mass production—winning the order in about three years.

On their own, they likely would have spent 5 to 10 years guessing at specs, with a real risk of failing before ever reaching the line.

## In Taiwan, the Contract Confirms the Relationship—It Doesn’t Create It

To succeed in Taiwan, you have to come through a warm door, treat the first meeting as an introduction rather than a close, keep small promises relentlessly, and prove you have local commitment.

That is where Double U comes in.

We are the bridge for overseas chip and deep-tech startups entering Taiwan. We don’t just make introductions—we open the right doors at Taiwan’s leading ODMs, JDMs, and brands, and stay in the trenches with you from your first handshake through demos, trial production, and mass production.

If you are ready to expand into the Taiwan market, choosing the right local partner is the single most important decision you will make.

**Planning your next trip to Taiwan?**

Let’s talk about who you should meet first—and how to turn your next visit into real engineering traction.

[Schedule an Intro Call with Double U →](/#contact)
`,
        ja: {
            title: '取引の前に、まず信頼を',
            summary: '優れたチップとわかりやすいデータシートだけでは、台湾での商談はまとまりません。台湾の半導体・AIサーバーのサプライチェーンで、なぜ受注より先に信頼が求められるのか。半導体スタートアップがその信頼を得るための道筋を解説します。',
            body: `
競合を上回るチップ、わかりやすいデータシート、既存製品をしのぐベンチマーク。万全の準備で台湾へ飛び、2日間で5件の商談をこなし、次の連絡を期待して帰国します。ところが数週間たっても、届くのは丁寧な返信だけで、話は一向に進みません。

多くの創業者は、これを「関心がない」と受け止めます。しかし台湾では、たいてい別の意味です。「まだ、御社のことをよく知らない」ということなのです。

## 2つの市場、2つの流儀

米国では、ビジネスは取引から始まります。提案に説得力があれば可否はすぐに決まり、契約が両社の関係を定めます。信頼は、損なわれない限り、最初からあるものとみなされます。

一方、台湾のODM・JDM・サーバー業界では、まず関係があり、取引はその後についてきます。信頼は最初から与えられるものではなく、自ら勝ち取るものです。新しい部品を採用すれば、エンジニアリングチームは何カ月もその対応にかかりきりになります。それは同時に、生産ラインが止まったときにもそのサプライヤーが存続しているかどうかに懸ける判断でもあります。台湾のサプライチェーンは、シリコンバレーに劣らずデータを重視します。ただし、そのデータに目を通してもらえるのは、提供元が信頼されてからです。

## AI時代に、信頼の重みが増す理由

台湾経済部（日本の経済産業省に相当）の2024年の発表によると、世界のAIサーバーの約90%は台湾企業が製造しています。AIラックのBOM（部品表）は膨大で、新規部品を1つ採用するたびに、ODMは自社の顧客に対するリスクを背負うことになります。

部品が採用されるのは、ODMの社内に「このサプライヤーなら任せられる」と推してくれるエンジニアがいるときだけです。そのエンジニアこそが、実質的な最初の顧客です。そして、その人が何より重視するのが信頼なのです。

## 実例：構想段階から量産まで3年

台湾で成功するために、世界的ブランドのような購買力は必要ありません。必要なのは、適切なルートと適切なパートナーです。

あるディープテック系スタートアップがDouble Uに相談に訪れたのは、まだ製品が完成していない構想段階のことでした。同社が手探りで仕様を決めずに済むよう、Double Uは台湾のTier 1顧客に直接引き合わせました。その関係を通じて、同社は次のことを実現しました。

- 顧客が求める市場仕様を正確に把握し、それに沿ったデモを開発
- 顧客のリソースを活用して、最初の試験を実施
- 第1世代の設計から試作、量産へと円滑に移行し、約3年で受注を獲得

自社だけで進めていれば、仕様を探るだけで5年から10年を費やし、生産ラインにたどり着く前に頓挫していた可能性も十分にありました。

## 台湾では、契約は関係を「裏付ける」もの。関係を「つくる」ものではない

台湾で成功するには、信頼できる紹介者を通じて接点を持ち、初回の商談を成約の場ではなく顔合わせと捉え、小さな約束を徹底して守り、現地に根を下ろす覚悟を示すことが欠かせません。

そこでお役に立てるのが、Double Uです。

Double Uは、台湾進出を目指す日本および世界の半導体・ディープテック系スタートアップの架け橋です。紹介だけで終わることはありません。台湾の大手ODM・JDM・ブランド企業のキーパーソンへとつなぎ、最初の顔合わせからデモ、試作、量産まで、現場で伴走します。

台湾市場への展開を本格的にお考えなら、適切な現地パートナー選びこそが、最も重要な決断になります。

**次の台湾出張をご計画中ですか？**

まず誰に会うべきか、そして次の訪問をどう具体的な技術協業につなげるか。ぜひ一度ご相談ください。

[Double Uとの初回相談を申し込む →](/ja/#contact)
`
        },
        ko: {
            title: '거래보다 신뢰가 먼저다',
            summary: '더 좋은 칩과 깔끔한 데이터시트만으로는 대만에서 거래가 성사되지 않습니다. 대만 반도체·AI 서버 공급망에서 왜 수주보다 신뢰가 먼저인지, 반도체 스타트업이 그 신뢰를 어떻게 얻을 수 있는지 살펴봅니다.',
            body: `
더 뛰어난 칩, 깔끔한 데이터시트, 기존 제품을 앞서는 벤치마크까지 갖췄습니다. 대만으로 날아가 이틀 동안 다섯 번의 미팅을 소화하고, 후속 연락을 기대하며 돌아옵니다. 하지만 몇 주가 지나도 정중한 답장만 올 뿐, 다음 단계로 이어지지 않습니다.

대부분의 창업자는 이를 '관심이 없다'는 뜻으로 받아들입니다. 그러나 대만에서는 대개 다른 의미입니다. '아직 귀사를 잘 모릅니다'라는 뜻입니다.

## 두 시장, 두 가지 방식

미국에서는 비즈니스가 거래에서 시작됩니다. 제안이 설득력 있으면 거래 여부가 빠르게 결정되고, 계약이 양사의 관계를 규정합니다. 신뢰는 깨지기 전까지 당연히 전제됩니다.

반면 대만의 ODM·JDM·서버 업계에서는 관계가 먼저이고 거래는 그 뒤를 따릅니다. 신뢰는 처음부터 주어지는 것이 아니라 스스로 얻어내야 하는 것입니다. 새 부품을 채택하면 엔지니어링 팀이 몇 달씩 매달려야 합니다. 생산 라인이 멈췄을 때도 그 공급업체가 사라지지 않고 끝까지 대응해 줄 것이라는 믿음으로 내리는 결정이기도 합니다. 대만 공급망은 실리콘밸리 못지않게 데이터를 중시합니다. 다만 그 데이터는 출처를 신뢰한 뒤에야 비로소 검토됩니다.

## AI 시대에 신뢰가 더 중요해진 이유

대만 경제부의 2024년 발표에 따르면 전 세계 AI 서버의 약 90%를 대만 기업이 만듭니다. AI 랙에는 방대한 규모의 부품(BOM)이 들어가며, 새 부품을 하나 채택할 때마다 ODM은 자사 고객에 대한 리스크를 떠안습니다.

부품이 채택되려면 ODM 내부에서 책임지고 추천해 줄 엔지니어가 있어야 합니다. 그 엔지니어가 사실상 첫 번째 고객입니다. 그리고 그 엔지니어를 움직이는 것은 결국 신뢰입니다.

## 실제 사례: 콘셉트에서 양산까지 3년

대만에서 성공하는 데 글로벌 브랜드 수준의 구매력이 필요한 것은 아닙니다. 필요한 것은 올바른 진입 통로와 믿을 수 있는 파트너입니다.

한 딥테크 스타트업은 완성된 제품도 없던 콘셉트 단계에서 Double U를 찾아왔습니다. 이 회사가 혼자서 사양을 추측하며 시행착오를 겪지 않도록, Double U는 대만의 티어 1 고객사에 직접 소개했습니다. 그 관계를 바탕으로 이 회사는 다음과 같은 성과를 거뒀습니다.

- 고객사가 요구하는 시장 사양을 정확히 파악하고 그에 맞춰 데모 제작
- 고객사의 자원을 활용해 첫 번째 테스트 진행
- 1세대 설계에서 시생산과 양산까지 순조롭게 이어 가며 약 3년 만에 수주 성공

혼자 진행했다면 사양을 짐작하는 데만 5년에서 10년을 보냈을 가능성이 크고, 생산 라인에 오르기도 전에 실패할 위험도 컸을 것입니다.

## 대만에서 계약은 관계를 확인할 뿐, 만들어 주지 않는다

대만에서 성공하려면 신뢰할 수 있는 소개를 통해 접점을 만들고, 첫 미팅을 계약의 자리가 아닌 인사의 자리로 여기며, 작은 약속을 철저히 지키고, 현지 시장에 대한 의지를 증명해야 합니다.

바로 이 과정에서 Double U가 함께합니다.

Double U는 대만에 진출하려는 한국 및 글로벌 반도체·딥테크 스타트업의 가교 역할을 합니다. 단순한 소개에 그치지 않습니다. 대만 주요 ODM·JDM·브랜드 기업의 적합한 담당자와 연결하고, 첫 만남부터 데모, 시생산, 양산까지 현장에서 함께 뜁니다.

대만 시장 진출을 준비하고 있다면, 적합한 현지 파트너를 고르는 일이 가장 중요한 결정이 될 것입니다.

**다음 대만 출장을 계획하고 계십니까?**

누구를 먼저 만나야 할지, 다음 방문을 어떻게 실질적인 기술 협력으로 이어 갈지 함께 논의해 보십시오.

[Double U와 첫 상담 예약하기 →](/ko/#contact)
`
        }
    }
];

// ---------- 以下為顯示用程式，一般不需要修改 ----------
// 其他語言 (選填)：文章裡加 zh / ja / ko: { title, summary, body }，中文、日文、韓文版網站就會顯示翻譯；沒填就顯示英文。

// 這個檔案也會被伺服器 (functions/perspective.js) 載入，用來產生搜尋引擎與 LinkedIn 看得到的文章頁，
// 所以下面的函式都可以指定語言 (lang)，而且不能假設一定有 document。
const PERSP_SITE = 'https://www.doubleu-tech.com';
const PERSP_PAGE_LANG = typeof document !== 'undefined' ? (document.documentElement.lang || 'en').slice(0, 2).toLowerCase() : 'en';
const PERSP_LANG = ['zh', 'ja', 'ko'].includes(PERSP_PAGE_LANG) ? PERSP_PAGE_LANG : 'en';

// 各語言網站的網址前綴 (canonical 用)
const PERSP_PREFIXES = { en: '', zh: '/zh-tw', ja: '/ja', ko: '/ko' };
const PERSP_PREFIX = PERSP_PREFIXES[PERSP_LANG];

const PERSP_UI_ALL = {
    en: {
        emptyTitle: 'First article coming soon',
        emptyText: "Practical perspectives on entering Taiwan's tech supply chain — published monthly.",
        read: 'Read article', allNews: 'All news', allPersp: 'All perspectives',
        news: 'News', persp: 'Perspectives', notFound: 'Article not found', moved: 'This article may have moved.',
        press: 'Press Release', by: 'By', minRead: (n) => `${n} min read`, source: 'Original release:'
    },
    zh: {
        emptyTitle: '第一篇文章即將推出',
        emptyText: '進入台灣科技供應鏈的實戰觀點，每月更新。',
        read: '閱讀文章', allNews: '所有新聞', allPersp: '所有觀點文章',
        news: '新聞', persp: '觀點', notFound: '找不到這篇文章', moved: '這篇文章可能已經移動。',
        press: '新聞稿', by: '作者', minRead: (n) => `閱讀時間約 ${n} 分鐘`, source: '新聞稿原文：'
    },
    ja: {
        emptyTitle: '最初の記事を近日公開予定',
        emptyText: '台湾のテック・サプライチェーン参入に役立つ実践的な視点をお届けします。',
        read: '記事を読む', allNews: 'ニュース一覧', allPersp: 'コラム一覧',
        news: 'ニュース', persp: 'コラム', notFound: '記事が見つかりません', moved: 'この記事は移動した可能性があります。',
        press: 'プレスリリース', by: '著者：', minRead: (n) => `約${n}分で読めます`, source: 'プレスリリース原文：'
    },
    ko: {
        emptyTitle: '첫 번째 아티클이 곧 공개됩니다',
        emptyText: '대만 테크 공급망 진출을 위한 실전 인사이트를 전해 드립니다.',
        read: '아티클 보기', allNews: '전체 뉴스', allPersp: '전체 아티클',
        news: '뉴스', persp: '아티클', notFound: '아티클을 찾을 수 없습니다', moved: '이 아티클은 이동되었을 수 있습니다.',
        press: '보도자료', by: '작성자', minRead: (n) => `읽는 시간 약 ${n}분`, source: '보도자료 원문:'
    }
};
const PERSP_UI = PERSP_UI_ALL[PERSP_LANG];

// 取得目前語言的欄位 (沒有翻譯就用英文)
function perspText(item, field, lang = PERSP_LANG) {
    return (item[lang] && item[lang][field]) || item[field];
}

function getPublishedPerspectives() {
    return perspectivesData
        .filter(item => item.published !== false)
        .sort((a, b) => b.date.localeCompare(a.date));
}

function formatPerspectiveDate(dateStr, lang = PERSP_LANG) {
    const [y, m] = dateStr.split('-').map(Number);
    if (lang === 'zh') return `${y} 年 ${m} 月`;
    if (lang === 'ja') return `${y}年${m}月`;
    if (lang === 'ko') return `${y}년 ${m}월`;
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return `${months[m - 1]} ${y}`;
}

// 閱讀時間：英文以字數計 (每分鐘 220 字)，中日韓以字元數計 (每分鐘約 450 字)
function readingMinutes(text, lang = PERSP_LANG) {
    const words = lang === 'en' ? text.trim().split(/\s+/).length : text.replace(/\s+/g, '').length / 2;
    return Math.max(1, Math.round(words / 220));
}

function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// 只允許 http(s)、mailto 和站內相對路徑，避免 javascript: 之類的連結
// 站內圖片 (assets/...) 一律轉成根目錄路徑，讓各語言資料夾底下的頁面也找得到
function safeUrl(url) {
    url = String(url || '').trim();
    if (/^assets\//i.test(url)) return '/' + url;
    // 外部網址 (http/https)、mailto、站內路徑 (/ 開頭但不能是 // 或 /\，那其實是外部網址)、站內頁面 (xxx.html)
    return /^(https?:\/\/[^\s]+|mailto:[^\s]+|\/(?![\/\\])[^\s]*|\.\/[^\s]*|[a-z0-9-]+\.html([?#][^\s]*)?)$/i.test(url) ? url : '#';
}

function figureHtml(src, caption) {
    const alt = escapeHtml(caption || '');
    return `<figure><img src="${escapeHtml(safeUrl(src))}" alt="${alt}" loading="lazy">${caption ? `<figcaption>${alt}</figcaption>` : ''}</figure>`;
}

// 簡易 Markdown → HTML
function markdownToHtml(md, lang = PERSP_LANG) {
    // 粗體 / 斜體只套用在文字上，不碰已產生的 HTML 標籤 (避免網址裡的 * 弄壞連結)
    const emphasis = (html) => html.split(/(<[^>]+>)/).map(part => part.startsWith('<') ? part : part
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\*([^*]+)\*/g, '<em>$1</em>')).join('');
    const inline = (s) => emphasis(escapeHtml(s)
        .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (m, alt, src) => `<img src="${safeUrl(src)}" alt="${alt}" loading="lazy">`)
        .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, text, href) => {
            const url = safeUrl(href);
            const external = /^https?:\/\//i.test(url);
            return `<a href="${url}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${text}</a>`;
        }));

    let html = '';
    let para = [];
    let list = null;

    // 中日文段落換行時不要插入空格
    const joiner = lang === 'zh' || lang === 'ja' ? '' : ' ';
    const flushPara = () => {
        if (para.length) { html += `<p>${inline(para.join(joiner))}</p>`; para = []; }
    };
    const closeList = () => {
        if (list) { html += `</${list}>`; list = null; }
    };

    for (const raw of md.replace(/\r/g, '').trim().split('\n')) {
        const line = raw.trim();
        let m;

        if (!line) { flushPara(); closeList(); continue; }

        // 獨立一行的圖片 → 圖片 + 圖說
        if ((m = line.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/))) {
            flushPara(); closeList();
            html += figureHtml(m[2], m[1]);
            continue;
        }

        if ((m = line.match(/^(#{2,3})\s+(.*)/))) {
            flushPara(); closeList();
            const tag = m[1].length === 2 ? 'h2' : 'h3';
            html += `<${tag}>${inline(m[2])}</${tag}>`;
            continue;
        }

        if ((m = line.match(/^>\s?(.*)/))) {
            flushPara(); closeList();
            html += `<blockquote>${inline(m[1])}</blockquote>`;
            continue;
        }

        const ul = line.match(/^[-*]\s+(.*)/);
        const ol = line.match(/^\d+\.\s+(.*)/);
        if (ul || ol) {
            flushPara();
            const type = ul ? 'ul' : 'ol';
            if (list !== type) { closeList(); html += `<${type}>`; list = type; }
            html += `<li>${inline((ul || ol)[1])}</li>`;
            continue;
        }

        closeList();
        para.push(line);
    }
    flushPara();
    closeList();
    return html;
}

// Insights 頁：文章卡片列表
function renderPerspectives(containerId, limit = null) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let items = getPublishedPerspectives();
    if (limit) items = items.slice(0, limit);

    if (!items.length) {
        container.innerHTML = `
            <div class="persp-empty">
                <strong>${PERSP_UI.emptyTitle}</strong>
                ${PERSP_UI.emptyText}
            </div>`;
        return;
    }

    container.innerHTML = '<div class="persp-grid">' + items.map(item => `
        <a href="${PERSP_PREFIX}/perspective?a=${encodeURIComponent(item.slug)}" class="persp-card">
            ${item.cover ? `<img class="persp-cover" src="${escapeHtml(safeUrl(item.cover))}" alt="" loading="lazy">` : ''}
            <div class="persp-meta">${escapeHtml(item.category)} <span>· ${formatPerspectiveDate(item.date)}</span></div>
            <h3>${escapeHtml(perspText(item, 'title'))}</h3>
            <p>${escapeHtml(perspText(item, 'summary'))}</p>
            <span class="read-more-btn">${PERSP_UI.read} &rarr;</span>
        </a>`).join('') + '</div>';
}

// 在 <head> 裡新增或更新一個標籤，例如 <link rel="canonical" href="...">
function setHeadTag(tag, keyAttr, keyValue, valueAttr, value) {
    let el = document.head.querySelector(`${tag}[${keyAttr}="${keyValue}"]`);
    if (!el) {
        el = document.createElement(tag);
        el.setAttribute(keyAttr, keyValue);
        document.head.appendChild(el);
    }
    el.setAttribute(valueAttr, value);
}

// 文章頁：?a=slug 顯示觀點文章；?n=slug 顯示站內新聞稿 (news-data.js 裡有 body 的那幾則)
// buildArticle 只負責「算出要顯示什麼」，瀏覽器 (renderArticle) 和伺服器 (functions/perspective.js) 共用，
// 確保兩邊產生的標題、網址和內文完全一樣。
// opts: { lang, kind: 'a' | 'n', slug, news (newsData 陣列), newsDateFn }
function buildArticle(opts) {
    const lang = opts.lang || PERSP_LANG;
    const ui = PERSP_UI_ALL[lang] || PERSP_UI_ALL.en;
    const prefix = PERSP_PREFIXES[lang] || '';
    const isNews = opts.kind === 'n';
    const slug = opts.slug || '';
    const news = opts.news || [];

    const item = !slug ? null : isNews
        ? news.find(n => n.slug && n.body && n.slug === slug)
        : getPublishedPerspectives().find(p => p.slug === slug);

    const back = isNews
        ? `<a href="${prefix}/insights#news" class="read-more-btn">&larr; ${ui.allNews}</a>`
        : `<a href="${prefix}/insights#perspectives" class="read-more-btn">&larr; ${ui.allPersp}</a>`;

    if (!item) {
        return {
            found: false, lang, isNews,
            pageTitle: `${ui.notFound} | Double U`,
            heroHtml: `
            <span class="sub-title">${isNews ? ui.news : ui.persp}</span>
            <h1>${ui.notFound}</h1>
            <p class="summary">${ui.moved} ${back}</p>`,
            bodyHtml: ''
        };
    }

    const title = perspText(item, 'title', lang);
    const summary = isNews ? perspText(item, 'desc', lang) : perspText(item, 'summary', lang);
    const text = perspText(item, 'body', lang);
    const dateLabel = isNews
        ? (typeof opts.newsDateFn === 'function' ? opts.newsDateFn(item, lang) : item.date)
        : formatPerspectiveDate(item.date, lang);

    // 這篇文章有哪些語言的完整翻譯 (英文一定有)。沒有翻譯的語言頁面顯示英文，正式網址 (canonical) 就指回英文版，避免重複內容
    const langs = ['en', 'ja', 'ko'].filter(l => l === 'en' || (item[l] && item[l].body));
    const urlFor = (l) => `${PERSP_SITE}${PERSP_PREFIXES[l]}/perspective?${isNews ? 'n' : 'a'}=${encodeURIComponent(item.slug)}`;
    // 正式網址 (canonical)：讓 Google 知道 www.doubleu-tech.com 才是正本，不要收錄 pages.dev 等重複網址
    const canonical = urlFor(langs.includes(lang) ? lang : 'en');
    const alternates = langs.map(l => ({ lang: l, url: urlFor(l) }));

    const meta = isNews
        ? `${ui.press} <span>· ${escapeHtml(dateLabel)}</span>`
        : `${escapeHtml(item.category)} <span>· ${dateLabel}</span>`;
    const byline = isNews
        ? ''
        : `<p class="article-byline">${ui.by} <strong>${escapeHtml(item.author || 'Double U')}</strong> · ${ui.minRead(readingMinutes(text, lang))}</p>`;

    const cover = isNews ? item.image : item.cover;
    const coverAlt = isNews ? (item.imageAlt || '') : '';
    let bodyHtml = cover ? figureHtml(cover, coverAlt).replace('<figure>', '<figure class="article-cover">') : '';
    bodyHtml += markdownToHtml(text, lang);
    if (isNews && item.link && item.link !== '#') {
        bodyHtml += `<p class="article-source">${ui.source} <a href="${escapeHtml(safeUrl(item.link))}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.link)}</a></p>`;
    }

    return {
        found: true, lang, isNews, item, title, summary, canonical, alternates,
        pageTitle: `${title} | Double U ${isNews ? ui.news : ui.persp}`,
        image: cover ? PERSP_SITE + safeUrl(cover) : '',
        author: isNews ? '' : (item.author || 'Double U'),
        datePublished: /^\d{4}-\d{2}-\d{2}$/.test(item.date || '') ? item.date : '',
        heroHtml: `
        ${back}
        <div class="persp-meta" style="margin-top: 25px;">${meta}</div>
        <h1>${escapeHtml(title)}</h1>
        <p class="summary">${escapeHtml(summary)}</p>
        ${byline}`,
        bodyHtml
    };
}

// 瀏覽器端：把文章畫到頁面上 (伺服器已經先放好同樣的內容，這裡再畫一次確保一致)
function renderArticle() {
    const params = new URLSearchParams(location.search);
    const isNews = params.has('n');
    const hero = document.getElementById('article-hero');
    const body = document.getElementById('article-body');

    const a = buildArticle({
        lang: PERSP_LANG,
        kind: isNews ? 'n' : 'a',
        slug: params.get(isNews ? 'n' : 'a'),
        news: typeof newsData !== 'undefined' ? newsData : [],
        newsDateFn: typeof newsDate === 'function' ? newsDate : null
    });

    document.title = a.pageTitle;
    hero.innerHTML = a.heroHtml;
    body.innerHTML = a.bodyHtml;

    if (!a.found) {
        setHeadTag('meta', 'name', 'robots', 'content', 'noindex');
        return;
    }
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', a.summary);
    setHeadTag('link', 'rel', 'canonical', 'href', a.canonical);
    setHeadTag('meta', 'property', 'og:url', 'content', a.canonical);
}

// 讓伺服器 (Cloudflare Pages Functions) 可以載入這個檔案；在瀏覽器裡這段不會執行
if (typeof module === 'object' && module && module.exports) {
    module.exports = { perspectivesData, getPublishedPerspectives, buildArticle, PERSP_SITE, PERSP_PREFIXES };
}
