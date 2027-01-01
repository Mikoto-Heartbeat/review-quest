/* Web・React: 教え方の中身。書き方は設計図を参照 */
{
const {HELP, $, byId, sprite, esc} = window.RQZ;

/* ---------- この分野で使い回す小さな部品(steps code link quiz は help-se.js から写した) ---------- */
/* 1手ずつ進める。view(i) が i 手目の見た目を返す。after(i) は描いた後の仕上げ */
const steps = (e, n, view, after) => { let i = 0;
  const draw = foc => { e.innerHTML = view(i) + `<div class="row"><button id="zb">戻る</button><button class="primary" id="zn">${i===n-1?"最初から":"1手進める"}</button></div>`;
    $("#zb").disabled = !i; $("#zb").onclick = () => { i--; draw(i ? "#zb" : "#zn") }; $("#zn").onclick = () => { i = (i+1)%n; draw("#zn") }; if (after) after(i); if (foc) $(foc).focus() };
  draw() };
/* コードを1行ずつ並べる。on は光らせる行、er は赤い行(どちらも0から数える) */
const code = (t, on=[], er=[]) => `<pre class="zcode">${t.split("\n").map((l,k)=>`<span class="${on.includes(k)?"on":er.includes(k)?"er":""}">${esc(l)||" "}</span>`).join("")}</pre>`;
const link = (u, t) => `<a href="https://${u}" target="_blank" rel="noopener">${t}</a>`;
/* 本物のHTMLとCSSを、まわりの見た目と混ざらない箱(shadow DOM)で動かす。渡すのは、このファイルに書いた決まった文だけ */
const WINDOW = `<svg viewBox="0 0 240 90" width="240" role="img" aria-label="雨にぬれた窓"><path d="M0 0h240v90H0z" fill="#3a3148"/><path d="M80 12h80v66H80z" fill="#f0d9a8"/><path d="M120 12v66M80 45h80" stroke="#3a3148" stroke-width="5"/><path d="M20 10l-6 18M50 40l-6 18M190 14l-6 18M222 46l-6 18M100 20l-5 14M145 50l-5 14" stroke="#c3cfe0" stroke-width="2"/></svg>`;
const live = (box, css, html) => { const r = box.shadowRoot || box.attachShadow({mode:"open"});
  r.innerHTML = `<style>:host{all:initial;display:block;box-sizing:border-box;background:#fff;color:#222;font:15px/1.7 sans-serif;border-radius:10px;overflow:auto}${css.replace(/img \{/g,"img, svg {")}</style>${html.replace(/<img[^>]*>/g,WINDOW)}`;
  r.querySelectorAll("a").forEach(a => a.onclick = x => x.preventDefault()) };

/* ========== we1 ホネグミン: HTMLとCSS ========== */
HELP.we11 = e => { e.innerHTML = `<p>ページは、2つの仕事に分かれています。<b>HTML は「これは何か」、CSS は「どう見せるか」</b>です。骨と、服の関係に似ています。</p>
<p><b>1. HTML は、文章に印をつける</b></p>${code(`<h1>雨の家</h1>
<p>窓に<b>灯り</b>がともる。</p>`)}
<p><code>&lt;h1&gt;</code> のような印が<b>タグ</b>です。始まりと終わりで、文章をはさみます。ブラウザは印を読み、<b>入れ物の中に入れ物がある形</b>に組み立てます。</p>${code(`ページ
├ h1「雨の家」
└ p「窓に」
   └ b「灯り」`)}
<p><b>2. CSS は、相手を選んで、見た目を頼む</b></p>${code(`p {
  color: navy;
  padding: 16px;
}`)}
<table><tr><th>部分</th><th>意味</th></tr><tr><td><code>p</code></td><td>だれに頼むか(<b>セレクタ</b>)</td></tr><tr><td><code>color</code></td><td>何を変えるか</td></tr><tr><td><code>navy</code></td><td>どう変えるか</td></tr></table>
<p><b>3. すべては、四角い箱</b></p><p>文章も画像もボタンも、画面では四角い箱です。箱は、内側から4つの層でできています。</p>
<div style="border:2px dashed var(--muted);padding:12px;text-align:center;font-size:.85rem">外の空き margin<div style="border:5px solid var(--gold);padding:14px;margin-top:4px">枠 border と、内の空き padding<div style="background:var(--accent);color:var(--accent-fg);padding:6px;margin-top:4px">中身</div></div></div>
<p>「くっつきすぎ」「はみ出す」という困りごとは、ほとんどがこの4つのどれかです。</p>
<p><b>なぜ分けるの？</b></p><ul><li>見た目だけを、あとから全部着せ替えられます。</li><li>画面を読み上げる道具は、HTML の印を頼りに読みます。見出しに <code>h1</code> と書くのは、大きくするためではなく、<b>「これが題名です」と伝えるため</b>です。</li></ul>
<p><b>まちがえても、赤いエラーは出ません。</b>ブラウザは、わからない所を黙って飛ばします。だから「効かない時は、つづりを疑う」が合言葉です。</p>` };

HELP.we12 = e => { e.innerHTML = `<p>見出し、文章、画像、リンクのあるページを、<b>何もない所から</b>作ります。スマホの幅でも崩れません。</p>
<p><b>1. 保存する</b></p><p>メモ帳に写し、<code>hondana.html</code> という名前で保存します。好きな写真を <code>mado.jpg</code> という名前にして、<b>同じ場所</b>に置きます。</p>${code(`<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport"
content="width=device-width">
<title>雨の日の本棚</title>
<style>
* { box-sizing: border-box; }
body {
  max-width: 640px;
  margin: 0 auto;
  padding: 16px;
  line-height: 1.8;
}
img { max-width: 100%; }
.books {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.book {
  flex: 1 1 180px;
  margin: 0;
  border: 1px solid gray;
  padding: 12px;
}
</style>
</head>
<body>
<h1>雨の日の本棚</h1>
<p>雨の夜に読みたい本です。</p>
<img src="mado.jpg"
 alt="雨にぬれた窓">
<h2>今月の3冊</h2>
<div class="books">
  <p class="book">1冊目</p>
  <p class="book">2冊目</p>
  <p class="book">3冊目</p>
</div>
<p><a href=
"https://www.aozora.gr.jp/">
青空文庫で読む</a></p>
</body>
</html>`,[4,5,15,18])}
<p><b>2. 光っている行が、スマホで崩れない理由</b></p><table><tr><th>書いた物</th><th>ないと、どうなる？</th></tr><tr><td><code>viewport</code></td><td>スマホがパソコンの幅(980px など)のつもりで描き、全部が小さく縮む</td></tr><tr><td><code>max-width: 100%</code></td><td>大きな写真が、画面の外へはみ出す</td></tr><tr><td><code>flex-wrap: wrap</code></td><td>箱が折り返さず、横1列のまま押しつぶされる</td></tr></table>
<p><b>3. 残りの大事な所</b></p><ul><li><b><code>alt</code>:</b> 写真が出ない時や、読み上げの時に使われる説明です。</li><li><b><code>class</code>:</b> 自分で付ける名札です。CSS では、頭に <code>.</code> を付けて呼びます。</li><li><b><code>flex: 1 1 180px</code>:</b> 「180px くらいを目安に、余ったら広がり、足りなければ縮む」という意味です。</li><li><b><code>box-sizing</code>:</b> 幅に、枠と内の空きを含めます。計算が楽になります。</li></ul>
<p><b>4. スマホの幅で確かめる</b></p><ol><li>ページを開いて F12 を押します(Mac は Command + Option + I)。</li><li>スマホとタブレットの絵のボタンを押します。</li><li>幅を 360 くらいにします。横に動かせてしまったら、どこかがはみ出しています。</li></ol>
<p><b>5. うまくいかない時</b></p><ul><li><b>写真が出ない:</b> 名前の大文字と小文字、<code>.jpg</code> と <code>.jpeg</code> の違い、置き場所を見ます。</li><li><b>CSS が効かない:</b> <code>;</code> や <code>}</code> の忘れ、<code>.book</code> の点の忘れが多いです。</li><li><b>名前が .html.txt になった:</b> 保存の時に「すべてのファイル」を選びます。</li></ul>
<p><b>さらに奥へ:</b> F12 の「要素」では、CSS を書きかえて、その場で試せます。読み直すと元に戻るので、こわしても大丈夫です。</p>
<p class="note">元の説明(日本語): ${link("developer.mozilla.org/ja/docs/Learn_web_development/Core/CSS_layout/Responsive_design","MDN レスポンシブデザイン")}</p>` };

HELP.we13 = e => { e.innerHTML = `<p>ページは、<b>お弁当</b>です。</p>
<table><tr><th>お弁当で</th><th>ページでは</th></tr><tr><td>「これはごはん」「これは卵焼き」と決める</td><td><b>HTML</b>: これは題名、これは文章</td></tr><tr><td>どこに置くか、何色の箱にするか</td><td><b>CSS</b>: 並べ方と、見た目</td></tr><tr><td>おかずを入れる小さなカップ</td><td><b>タグ</b>: 始まりと終わりで包む</td></tr><tr><td>カップの内側のすき間</td><td><b>padding</b>: 中身と枠の間</td></tr><tr><td>カップと、となりのカップのすき間</td><td><b>margin</b>: 箱と箱の間</td></tr><tr><td>「赤いカップは全部、左に」と頼む</td><td><b>class</b>: 同じ名札の物に、まとめて頼む</td></tr></table>
<p><b>お弁当の失敗で考える</b></p><ul><li>カップのふちを閉じ忘れた → 汁が、となりのごはんまで流れます。<b>終わりのタグを忘れると、見た目が後ろまで広がります。</b></li><li>ごはんを「大きいから」と題名の場所に置いた → 見た目で印を選ぶと、読み上げる道具が困ります。</li><li>大きな箱に合わせて詰めた → 小さな箱(スマホ)では、ふたが閉まりません。はじめに小さい箱で考えると楽です。</li></ul>
<p><b>豆知識1:</b> HTML の最後の L は Language、「言葉」という意味です。計算をする言葉ではなく、<b>文章に印をつける言葉</b>です。</p>
<p><b>豆知識2:</b> CSS の C は Cascading、「滝のように流れ落ちる」という意味です。いくつもの頼みごとが上から流れてきて、重なったら、決まった順番で勝つ方が選ばれます。<b>雨の町にぴったりの名前です。</b></p>
<p><b>やってみる:</b> 好きなサイトを開いて、頭の中で四角い線を引いてください。題名の箱、写真の箱、ボタンの箱。<b>どんなに凝ったページも、箱の中の箱です。</b></p>` };

HELP.we14 = e => {
  const T = "<h1>雨の家</h1>\n<p>窓に灯りがともる。</p>", W = T + `\n<div class="mado">\n  <b>窓1</b>\n  <b>窓2</b>\n</div>`, B = `.mado b {\n  display: block;\n  border: 2px solid;\n  padding: 8px;\n}`;
  const S = [["","雨の家\n窓に灯りがともる。",[[],[]],"<b>まず、文字だけ。</b>行を変えて書いたのに、画面では1行につながりました。ブラウザには、どこが題名かわかりません。"],
    ["",T,[[],[0,1]],"<b>印をつけました。</b><code>h1</code> は題名、<code>p</code> は文章。大きさと行の区切りは、ブラウザが用意した見た目です。"],
    [B,W,[[0,1,2,3,4],[2,3,4,5]],"<b>窓を2つ足しました。</b><code>class</code> は名札です。<code>display: block</code> は「四角い箱になって」という頼みで、箱は<b>縦に積まれます</b>。"],
    [B+`\n.mado {\n  display: flex;\n}`,W,[[5,6,7],[]],"<b><code>display: flex</code> と頼みました。</b>名札 <code>mado</code> の中身が、横に並びます。頼む相手は、窓ではなく<b>窓を包む箱</b>です。"],
    [B+`\n.mado {\n  display: flex;\n  gap: 16px;\n}`,W,[[7],[]],"<b><code>gap</code> で、箱と箱の間を空けました。</b>くっついていた窓が離れました。"],
    [B+`\n.mado {\n  display: flex;\n  gap: 16px;\n}\nmain {\n  padding: 24px;\n}`,`<main>\n${W}\n</main>`,[[9,10,11],[0,7]],"<b>全体を <code>main</code> で包み、内側に空きを作りました。</b>ふちに詰まっていた文字が、息をし始めます。"],
    [B+`\n.mado {\n  display: flex;\n  gap: 16px;\n}\nmain {\n  padding: 24px;\n  background: #2b2438;\n  color: #f0d9a8;\n}`,`<main>\n${W}\n</main>`,[[11,12],[]],"<b>夜の色にしました。</b>HTML は1文字も変えていません。骨はそのまま、服だけを着せ替えました。"]];
  steps(e, S.length, i => { const s = S[i];
    return `<p class="note">${i+1} / ${S.length}　上がコード、下がそれを本当に動かした画面です。</p>${s[0]?`<p><b>CSS(見せ方)</b></p>${code(s[0],s[2][0])}`:""}<p><b>HTML(何か)</b></p>${code(s[1],s[2][1])}<p><b>画面</b></p><div id="zlv"></div><p aria-live="polite">${s[3]}</p>${i===S.length-1?`<p><b>困ったら、この順で考えます。</b>印は合っているか。箱はどう並ぶか。空きはどこか。色は最後です。</p>`:""}` },
    i => live($("#zlv"), S[i][0], S[i][1])) };

HELP.we15 = e => { e.innerHTML = `<p>同じ HTML です。<b>違うのは、CSS の3か所だけ</b>です。</p>
<div class="two"><figure><figcaption>直す前</figcaption><div id="zl1"></div></figure><figure><figcaption>直した後</figcaption><div id="zl2"></div></figure></div>
<table><tr><th></th><th>直す前</th><th>直した後</th></tr><tr><th>幅</th><td><code>width: 260px</code><br>はみ出す</td><td>決めない<br>画面に合わせて縮む</td></tr><tr><th>内の空き</th><td>なし</td><td><code>12px</code></td></tr><tr><th>箱の間</th><td>なし</td><td><code>gap: 8px</code></td></tr></table>
<p>左の画面は、横に動かさないと右端が見えません。スマホで崩れるページは、たいていこれです。</p>
<p><b>1. 2つの空き</b></p><table><tr><th></th><th>padding</th><th>margin</th></tr><tr><th>場所</th><td>枠の内側</td><td>枠の外側</td></tr><tr><th>背景の色</th><td>つく</td><td>つかない</td></tr><tr><th>使う時</th><td>文字が枠に近すぎる</td><td>となりと近すぎる</td></tr></table>
<p><b>2. 2種類の箱</b></p><table><tr><th></th><th>縦に積まれる</th><th>文の中に並ぶ</th></tr><tr><th>例</th><td><code>h1</code> <code>p</code> <code>div</code></td><td><code>a</code> <code>b</code> <code>span</code></td></tr><tr><th>幅の指定</th><td>効く</td><td>効かない</td></tr></table><p>リンクに <code>width</code> を付けても変わらないのは、このためです。<code>display: inline-block</code> などを頼むと、効くようになります。</p>
<p><b>3. 名札の付け方</b></p><table><tr><th></th><th>class</th><th>id</th></tr><tr><th>使える数</th><td>何個でも</td><td>ページに1個だけ</td></tr><tr><th>CSSでは</th><td><code>.book</code></td><td><code>#book</code></td></tr><tr><th>迷ったら</th><td>こちら</td><td>JavaScript で1つを探す時</td></tr></table>
<p><b>4. 幅の決め方</b></p><table><tr><th>書き方</th><th>スマホの幅では</th></tr><tr><td><code>width: 640px</code></td><td>× はみ出す</td></tr><tr><td><code>max-width: 640px</code></td><td>○ 640px より広がらず、狭ければ縮む</td></tr></table>
<p><b>コツ:</b> 崩れたら、まず <code>width</code> を探します。数字で固定した幅を <code>max-width</code> に変えるだけで、直ることがよくあります。</p>`;
  const H = "<h1>本棚</h1><div class=\"s\"><p>雨の本</p><p>夜の本</p></div>", C = "h1,p{margin:0}h1{font-size:18px}p{border:1px solid #889}.s{display:grid}";
  live($("#zl1"), C+"p{width:260px}", H); live($("#zl2"), C+":host{padding:12px}p{padding:12px}.s{gap:8px}", H) };

HELP.we16 = e => { let mode = 0;
  const H = `<main><h1>雨の日の本棚</h1><p>雨の夜に読みたい本です。</p><img src="mado.jpg"><h2>今月の3冊</h2><div class="books"><p class="book">銀河の本</p><p class="book">猫の本</p><p class="book">海の本</p></div><p><a href="#">青空文庫で読む</a></p></main>`;
  const C = "*{box-sizing:border-box}main{padding:16px;background:#2b2438;color:#ece5ea}h1{font-size:20px;margin:0;color:#f0d9a8}h2{font-size:16px}a{color:#c3cfe0}img { max-width:100%;height:auto;border-radius:8px }.books{display:flex;gap:12px}.book{margin:0;border:1px solid #b0a5b7;border-radius:8px;padding:10px}";
  const M = [["完成",C+".books{flex-wrap:wrap}.book{flex:1 1 100px}","幅を変えても、本の箱が折り返し、写真も縮みます。横にははみ出しません。"],["服をぬがせる","","<b>CSS を外しました。</b>読めるし、順番もわかります。これが HTML だけの姿、骨です。"],["折り返しを忘れる",C+".book{flex:0 0 130px}","<b>箱の幅を固定し、折り返しも忘れました。</b>狭くすると、入りきらない本が、画面の外へ消えます。"]];
  e.innerHTML = `<p>先に、完成したページを触ってください。<b>幅を動かす</b>と、スマホにもパソコンにもなります。</p><label for="zr">画面の幅</label><input type="range" id="zr" min="50" max="100" value="100"><div class="row">${M.map((m,i)=>`<button data-k="${i}" aria-pressed="${!i}">${m[0]}</button>`).join("")}</div><div id="zlv"></div><p id="zres" role="status"></p>
<p><b>逆にたどると、作る順番はこうです。</b></p><ol><li>お手本を見ずに、もう1ページ作る。</li><li>その前に、幅を狭くして、はみ出す所を直す。</li><li>その前に、箱を並べ、空きと色を付ける(CSS)。</li><li>その前に、見出し、文章、画像、リンクを、上から順に書く(HTML)。</li><li>その前に、紙に四角を描いて、何を置くか決める。</li></ol>
<p><b>軽く始めるなら:</b> 今日は、メモ帳に <code>&lt;h1&gt;こんにちは&lt;/h1&gt;</code> と書いて <code>.html</code> で保存し、開くだけ。それだけで、あなたのページが1枚生まれます。</p>`;
  const show = () => { live($("#zlv"), M[mode][1], H); $("#zres").innerHTML = M[mode][2] };
  $("#zr").oninput = x => { $("#zlv").style.width = x.target.value + "%" };
  e.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { mode = +b.dataset.k; e.querySelectorAll("[data-k]").forEach(x => x.setAttribute("aria-pressed", String(+x.dataset.k === mode))); show() }); show() };

HELP.we17 = e => { const G = ["<h1>","雨の家","</h1>","<p>","窓に","<b>","灯り","</b>","</p>"], O = [4,7,0,8,2,5,1,3,6];
  const HINT = ["家の始まりは、題名から。題名を開くタグは、どれでしょう？","開いたら、中身を入れます。題名の文字は？","題名は終わりました。開いた物を、閉じましょう。","次は文章です。文章を開くタグは？","文章の最初の言葉は？","「灯り」だけを太くしたい。その前に、太字を開きます。","太字の中に入れる言葉は？","まだ2つ開いています。<b>最後に開いた物から</b>、先に閉じます。","残りは1つ。いちばん外側を閉じます。"];
  let at = 0, msg = "";
  const draw = foc => { const end = at === G.length; let d = 0;
    const lines = G.slice(0,at).map(t => { if (t.startsWith("</")) d--; const s = "  ".repeat(d)+t; if (/^<\w/.test(t)) d++; return s });
    e.innerHTML = `<div class="manga"><div>${sprite(byId("we1"))}<p>「骨が、ばらばらになっちゃった。ぼく、家になりたいのに」</p></div><div><p>雨の中に、9本の骨が落ちている。<br>作りたい家は、こう。</p><p style="font-size:1.2rem;font-weight:900">雨の家</p><p>窓に<b>灯り</b></p></div></div>
<p><b>ゲーム(${at} / ${G.length}):</b> 骨を、正しい順番に押して組み立ててください。</p><div class="row">${O.map(k=>`<button data-g="${k}" ${k<at?"disabled":""} style="${k<at?"opacity:.25":""}">${esc(G[k])}</button>`).join("")}</div>
${code(lines.join("\n")||"(まだ何もない)",at?[at-1]:[])}<p role="status">${msg||"最初の骨は、どれでしょう？"}</p>
<div class="manga"><div class="${end?"lit":""}">${end?`<p style="font-size:1.2rem;font-weight:900">雨の家</p><p>窓に<b>灯り</b></p>`:"<p>暗い空き地に、雨の音だけ。</p>"}</div><div class="${end?"lit":""}">${sprite(byId("we1"))}<p>${end?"「ぼくの中に、だれかの灯りがある」":"「……」"}</p></div></div>
${end?`<p><b>開いた物は、閉じる。最後に開いた物から、先に閉じる。</b>どんなに大きなページも、この約束だけで立っています。</p><div class="row"><button id="zre">もう一度</button></div>`:""}`;
    e.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { const k = +b.dataset.g;
      if (k === at) { at++; msg = at === G.length ? "<b>家が立ちました。</b>" : "<b>ぴたり。</b>骨がつながりました。"; draw(at === G.length ? "#zre" : `[data-g="${O.find(x=>x>=at)}"]`) }
      else { msg = `<b>まだ、はまりません。</b>${HINT[at]}`; draw(`[data-g="${k}"]`) } });
    if (end) $("#zre").onclick = () => { at = 0; msg = ""; draw('[data-g="0"]') }; if (foc) $(foc).focus() };
  draw() };

/* ========== we2 ウゴカンゾウ: JavaScript (7番は zukan.js) ========== */
HELP.we21 = e => { e.innerHTML = `<p>HTML だけの画面は、絵と同じで動きません。<b>JavaScript は、画面を後から書きかえる係</b>です。動く画面は、どれも3つの部品でできています。</p>
<table><tr><th>部品</th><th>役目</th></tr><tr><th>イベント</th><td><b>きっかけ。</b>押された、文字が入った、など</td></tr><tr><th>関数</th><td><b>仕事。</b>やることをまとめて、名前や場所を付けた物</td></tr><tr><th>DOM</th><td><b>画面の部品一覧。</b>ここを書きかえると、見た目が変わる</td></tr></table>
<p><b>いちばん小さな見本</b></p><p>試してください。</p><div class="app"><div class="row"><button id="zgo1">押す</button><b id="zout1" role="status">まだ静か</b></div></div>${code(`const btn = document
  .querySelector("#go");
const out = document
  .querySelector("#out");

btn.onclick = () => {
  out.textContent = "雨の音";
};`,[5,6])}
<ol><li><b>探す:</b> <code>querySelector</code> で、画面の部品をつかみます。<code>#go</code> は、id が go の物、という意味です。</li><li><b>頼む:</b> <code>onclick</code> に仕事を渡します。<b>ここでは、まだ何も起きません。</b></li><li><b>待つ:</b> ブラウザは、押されるまで静かに待ちます。</li><li><b>動く:</b> 押されたら、渡した仕事をします。文字が変わります。</li></ol>
<p><b>なぜ「頼んで、待つ」の？</b></p><p>いつ押されるかは、だれにもわからないからです。「押されたらこれをして」と先に渡しておけば、待っている間に、ほかのこともできます。</p>
<p><b>DOM とは</b></p><p>ブラウザは HTML の文章を読み、部品の一覧に組み立てます。それが DOM です。JavaScript が書きかえるのは<b>DOM だけで、元の HTML ファイルは変わりません</b>。だから、読み直すと最初に戻ります。</p>
<p><b>つまずきやすい所:</b> 部品がまだない時に探すと、見つかりません。<code>&lt;script&gt;</code> は、HTML の最後に書くと安全です。</p>
<p class="note">元の説明(日本語): ${link("developer.mozilla.org/ja/docs/Learn_web_development/Core/Scripting/Events","MDN イベント入門")}</p>`;
  $("#zgo1").onclick = () => { $("#zout1").textContent = $("#zout1").textContent === "雨の音" ? "まだ静か" : "雨の音" } };

HELP.we22 = e => { e.innerHTML = `<p>入力した数で結果が変わる「割り勘」を作り、<b>わざと壊して、直す</b>ところまで進めます。</p>
<p><b>1. 作る</b></p><p><code>warikan.html</code> という名前で保存し、ブラウザで開きます。</p>${code(`<!doctype html>
<html lang="ja">
<meta charset="utf-8">
<meta name="viewport"
content="width=device-width">
<title>割り勘</title>
<h1>割り勘</h1>
<label>合計(円)
  <input id="yen"
   type="number"></label>
<label>人数
  <input id="hito"
   type="number"></label>
<button id="go">計算</button>
<p id="out"></p>
<script>
const $ = s =>
  document.querySelector(s);

$("#go").onclick = () => {
  const y =
    Number($("#yen").value);
  const h =
    Number($("#hito").value);
  if (y < 1 || h < 1) {
    $("#out").textContent =
      "1以上の数を入れて";
    return;
  }
  const one = Math.ceil(y/h);
  $("#out").textContent =
    "1人 " + one + "円";
};
</script>
</html>`,[20,21,29,30,31])}
<p>1000円を3人で割ると、「1人 334円」と出ます。<code>Math.ceil</code> は切り上げです。</p>
<table><tr><th>書いた物</th><th>なぜ必要？</th></tr><tr><td><code>.value</code></td><td>入力欄の中身を読む。中身は<b>いつも文字</b></td></tr><tr><td><code>Number( )</code></td><td>文字を数に変える。足し算では特に大事</td></tr><tr><td><code>return</code></td><td>ここで仕事を終える。下へ進ませない</td></tr></table>
<p><b>2. わざと壊す</b></p><p>最後の <code>#out</code> を <code>#ot</code> に変えて保存し、読み直して計算します。<b>何も起きません。</b>ここからが本番です。</p>
<ol><li>F12 を押します(Mac は Command + Option + I)。</li><li>「コンソール」を開きます。赤い文があります。</li></ol>${code(`Uncaught TypeError:
 Cannot set properties of
 null (setting 'textContent')`,[],[0,1,2])}
<p>意味は「<b>null に textContent を入れようとした</b>」。null は「見つからなかった」のしるしです。つまり、<b>探した名前の部品がありません</b>。右はしの <code>warikan.html:31</code> のような数字が、行の場所です。</p>
<p><b>3. 動かない時の順番</b></p><table><tr><th>コンソール</th><th>見る所</th></tr><tr><td>null と出る</td><td>id のつづり、<code>#</code> の忘れ、<code>script</code> の位置</td></tr><tr><td>is not defined</td><td>名前のつづり、作る前に使っていないか</td></tr><tr><td>何も出ない</td><td>仕事が始まっていない。中の1行目に <code>console.log("来た")</code> を入れて、押す</td></tr><tr><td>答えが NaN</td><td>数でない物を計算した。<code>console.log(y, h)</code> で中身を見る</td></tr></table>
<p><code>console.log</code> は、途中の中身をコンソールにだけ出す道具です。<b>想像せず、見る。</b>直す速さが、まるで変わります。</p>
<p><b>さらに奥へ:</b> 閉じても消えないようにするには、<code>localStorage</code> を使います。ミカンセイの「奥の奥まで具体的に」に、完全な見本「持ち物メモ」があります。</p>
<p class="note">元の説明(日本語): ${link("developer.mozilla.org/ja/docs/Web/API/Document/querySelector","MDN querySelector")}</p>` };

HELP.we23 = e => { e.innerHTML = `<p>JavaScript は、<b>果物屋の呼び鈴</b>です。</p>
<table><tr><th>果物屋で</th><th>プログラムでは</th></tr><tr><td>お客さんが、呼び鈴を押す</td><td><b>イベント</b>: きっかけ</td></tr><tr><td>「鳴ったら、桃を1つ包む」という紙</td><td><b>関数</b>: やることをまとめた物</td></tr><tr><td>その紙を、呼び鈴の横に貼っておく</td><td><code>onclick</code> に渡す: 頼んでおく</td></tr><tr><td>店の棚。並べかえると、見た目が変わる</td><td><b>DOM</b>: 画面の部品一覧</td></tr><tr><td>店の設計図。棚を動かしても変わらない</td><td><b>HTMLファイル</b></td></tr></table>
<p><b>店の失敗で考える</b></p><ul><li>紙を貼る時に、うっかり自分で桃を包んでしまった → <code>onclick = tsutsumu()</code> と、<b>カッコを付けた</b>時です。押す前に動いてしまいます。渡すのは <code>tsutsumu</code> という紙だけです。</li><li>呼び鈴を取り付ける前に、紙を貼ろうとした → 部品ができる前に探した時です。</li><li>注文の紙に「3」と「4」と書いてあり、並べて「34個ですね」と言った → 入力欄の中身は<b>文字</b>だからです。<code>Number( )</code> で数にしてから足します。</li></ul>
<p><b>豆知識1:</b> JavaScript の最初の見本は、1995年の5月に、約<b>10日間</b>で作られました。最初の名前は Mocha、コーヒーの名前です。</p>
<p><b>豆知識2:</b> Java と JavaScript は、ほとんど別の言葉です。当時人気だった Java にあやかって、名前が付きました。<b>メロンとメロンパンくらい違います。</b></p>
<p><b>やってみる:</b> 今日使ったアプリで、押したら変わる所を3つ見つけてください。そして「何がきっかけで、どんな仕事をして、どこが変わった？」と言ってみます。<b>もう、設計図が読めています。</b></p>
<p class="note">豆知識の元(英語): ${link("www.digitec.ch/en/page/30-years-of-javascript-how-a-10-day-prototype-brought-the-internet-to-life-40927","JavaScript の30年")}</p>` };

HELP.we24 = e => { const C = `let n = 0;
btn.onclick = () => {
  n = n + 1;
  out.textContent = n;
};
console.log("準備できた");`;
  const S = [[0,"0","なし","-","<b>ページを開きました。</b>上から順に読みます。まず、n の箱に 0 を入れます。"],
    [1,"0","渡した","-","<b>仕事を渡します。</b>「押されたら、中の2行をして」と頼んだだけ。<b>中の行は、まだ動きません。</b>"],
    [5,"0","渡した","-","<b>中を飛びこえて、最後の行へ。</b>コンソールに「準備できた」と出ます。書いた順と、動く順が違います。"],
    [-1,"0","待つ","-","<b>静かな時間です。</b>コードはどこも動いていません。ブラウザが、押されるのを待っています。"],
    [2,"1","動く","-","<b>押されました。</b>ここで初めて、中へ入ります。0 + 1 を計算し、n は 1 になりました。<b>でも、画面はまだ変わっていません。</b>"],
    [3,"1","動く","1","<b>画面を書きかえました。</b>この行があるから、見た目が変わります。"],
    [-1,"1","待つ","1","<b>また、静かになりました。</b>n の 1 は、消えずに残っています。"],
    [2,"2","動く","1","<b>もう一度、押されました。</b>同じ仕事を、また頭から。1 + 1 で、n は 2 です。画面はまだ 1 のまま。"],
    [3,"2","動く","2","<b>画面も 2 になりました。</b>箱を変える行と、画面を変える行。<b>両方</b>が必要でした。"]];
  steps(e, S.length, i => { const s = S[i];
    return `<p class="note">${i+1} / ${S.length}　光っている行を、今、動かしています。</p>${code(C,s[0]<0?[]:[s[0]])}<div class="zbox"><div>n の箱<b>${s[1]}</b></div><div>頼んだ仕事<b>${s[2]}</b></div><div>画面<b>${s[3]}</b></div></div><p aria-live="polite">${s[4]}</p>${i===S.length-1?"<p><b>「数えているのに、画面が変わらない」</b>という時は、書きかえる行を忘れています。</p>":""}` }) };

HELP.we25 = e => { e.innerHTML = `<p>1文字違うだけで、結果が変わるものを並べます。まず、いちばん多いまちがいを試してください。</p>
<div class="app"><div class="two"><label>1つ目<input type="text" inputmode="numeric" id="zr" value="3" autocomplete="off"></label><label>2つ目<input type="text" inputmode="numeric" id="zr2" value="4" autocomplete="off"></label></div><div class="two"><div><code>a + b</code><br><b id="zres" style="font-size:1.5rem;overflow-wrap:anywhere"></b></div><div><code>Number(a) + Number(b)</code><br><b id="zres2" style="font-size:1.5rem;overflow-wrap:anywhere"></b></div></div></div>
<p>入力欄の中身は<b>文字</b>なので、<code>+</code> は「つなぐ」になります。数に変えると「足す」になります。数でない物を入れると <code>NaN</code>、「数ではない」という答えです。</p>
<p><b>1. 渡すか、動かすか</b></p><table><tr><th>書き方</th><th>いつ動く？</th></tr><tr><td><code>onclick = hello</code></td><td>○ 押された時</td></tr><tr><td><code>onclick = hello()</code></td><td>× ページを開いた時に、すぐ。押しても動かない</td></tr></table>
<p><b>2. 似ている記号</b></p><table><tr><th>記号</th><th>意味</th></tr><tr><td><code>=</code></td><td>箱に<b>入れる</b></td></tr><tr><td><code>===</code></td><td>同じか<b>比べる</b>。ふだんはこれ</td></tr><tr><td><code>==</code></td><td>種類を変えてまで比べる。<code>"3" == 3</code> が「同じ」になるので、避ける</td></tr></table>
<p><b>3. 箱の作り方</b></p><table><tr><th></th><th>const</th><th>let</th></tr><tr><th>入れ直し</th><td>できない</td><td>できる</td></tr><tr><th>使う物</th><td>画面の部品、変わらない値</td><td>回数、合計</td></tr><tr><th>迷ったら</th><td>こちら</td><td>エラーが出てから変える</td></tr></table>
<p><b>4. 中身の取り出し方</b></p><table><tr><th>相手</th><th>使う物</th></tr><tr><th>入力欄</th><td><code>.value</code></td></tr><tr><th>文章や題名</th><td><code>.textContent</code></td></tr></table>
<p><b>5. Python との違い</b></p><table><tr><th></th><th>Python</th><th>JavaScript</th></tr><tr><th>区切り</th><td>字下げ</td><td><code>{ }</code></td></tr><tr><th>出す</th><td><code>print</code></td><td><code>console.log</code></td></tr><tr><th>何もない</th><td><code>None</code></td><td><code>null</code></td></tr><tr><th>文字と数</th><td><code>"3"+4</code> は<br>エラー</td><td><code>"3"+4</code> は<br>"34"</td></tr></table>
<p><b>コツ:</b> JavaScript は、おかしくても黙って進むことがあります。だから、途中を <code>console.log</code> で見る習慣が、Python より大事です。</p>`;
  const go = () => { const a = $("#zr").value, b = $("#zr2").value; $("#zres").textContent = `"${a+b}"`; $("#zres2").textContent = String(Number(a)+Number(b)) };
  $("#zr").oninput = $("#zr2").oninput = go; go() };

HELP.we26 = e => { let see = false;
  e.innerHTML = `<p>完成品はこれです。まず、数を変えて押してください。</p><div class="app"><b>割り勘</b><div class="two"><label>合計(円)<input type="text" inputmode="numeric" id="zr" value="1000" autocomplete="off"></label><label>人数<input type="text" inputmode="numeric" id="zr2" value="3" autocomplete="off"></label></div><button class="primary" id="zn">計算</button><b id="zres" role="status" style="font-size:1.3rem">　</b></div>
<div class="row"><button id="zcut" aria-pressed="false">中の仕事を見せる</button></div><div id="zin2" hidden></div>
<p>することは、<b>読む、計算する、書く</b>の3つだけです。むずかしそうなアプリも、この3つの繰り返しでできています。</p>
<p><b>逆にたどると、作る順番はこうです。</b></p><ol><li>変な数を入れても、困らないようにする。</li><li>その前に、入力した数で結果を変える(読む、計算する、書く)。</li><li>その前に、押したら、いつも同じ「334円」と出るようにする。<b>計算は、まだしません。</b></li><li>その前に、押したら、コンソールに「来た」と出す。</li><li>その前に、入力欄とボタンを HTML で置く。動かなくて大丈夫です。</li></ol>
<p>1つ進むたびに、画面で確かめます。壊れたら、<b>今書いた所だけ</b>を見ればよいからです。</p>
<p><b>軽く始めるなら:</b> このページで F12 を押し、コンソールに <code>1 + 1</code> と打って Enter。答えが返ってきたら、もう JavaScript を動かしました。</p>`;
  const go = () => { const a = $("#zr").value, b = $("#zr2").value, y = Number(a), h = Number(b), ng = !(y >= 1 && h >= 1), r = ng ? "1以上の数を入れて" : `1人 ${Math.ceil(y/h).toLocaleString()}円`;
    $("#zres").textContent = r;
    $("#zin2").innerHTML = `<table><tr><th>きっかけ</th><td>「計算」が押された</td></tr><tr><th>読む</th><td>"${esc(a)}" と "${esc(b)}" を、数の ${y} と ${h} に変えた</td></tr><tr><th>計算する</th><td>${ng?"1より小さいか、数ではないので、ここでやめた":`${y} ÷ ${h} を切り上げて ${Math.ceil(y/h)}`}</td></tr><tr><th>書く</th><td>画面に「${r}」と出した</td></tr></table>` };
  $("#zn").onclick = go;
  $("#zcut").onclick = () => { see = !see; $("#zcut").setAttribute("aria-pressed", String(see)); if (!$("#zin2").innerHTML) go(); $("#zin2").hidden = !see } };

/* ========== we3 ブンレツスライム: Reactの部品と状態 (6番は zukan.js) ========== */
HELP.we31 = e => { e.innerHTML = `<p>JavaScript だけで大きな画面を作ると、「数を変えた。あ、合計の文字も、ボタンの色も変えないと」と、<b>書きかえ忘れ</b>が増えます。React は、この困りごとをなくす道具です。</p>
<p style="font-size:1.1rem"><b>「この数の時は、こういう画面」とだけ書く。書きかえは、React がする。</b></p>
<table><tr><th>言葉</th><th>意味</th></tr><tr><th>部品</th><td>画面の一部を返す関数。<b>コンポーネント</b>とも呼ぶ</td></tr><tr><th>props</th><td>親の部品から<b>渡される</b>物。受け取った側は変えない</td></tr><tr><th>state</th><td>部品が<b>自分で覚えている</b>物。変わると、画面も変わる</td></tr></table>
<p><b>いちばん小さな部品</b></p>${code(`function Lamp(props) {
  const [on, setOn] =
    useState(false);
  return (
    <button onClick={() =>
      setOn(!on)}>
      {props.name}
      {on ? "あかり" : "やみ"}
    </button>
  );
}`,[1,2,5])}
<ul><li><code>useState(false)</code>: 最初の値は false、と決めて、覚える場所を作ります。</li><li><code>on</code> は今の値、<code>setOn</code> は変えるためのボタンのような物です。</li><li><code>{ }</code> の中には、JavaScript の値を書けます。HTML に似たこの書き方を <b>JSX</b> と呼びます。</li></ul>
<p><code>&lt;Lamp name="北の窓" /&gt;</code> と <code>&lt;Lamp name="南の窓" /&gt;</code> を並べると、<b>それぞれが別々に覚えます</b>。片方をつけても、もう片方は暗いままです。</p>
<p><b>押した時に起きること</b></p><ol><li><code>setOn</code> が「次はこの値で」と React に頼みます。</li><li>React が、部品の関数を<b>もう一度</b>呼びます。</li><li>返ってきた画面を前と比べ、<b>違う所だけ</b>を書きかえます。</li></ol>
<p><b>なぜ、ふつうの変数ではだめなの？</b></p><p>理由は2つです。変えたことに、React が気づきません。そして、関数が呼ばれるたびに、最初の値に戻ってしまいます。</p>
<p class="note">元の説明(英語): ${link("react.dev/learn/state-as-a-snapshot","React公式 state の仕組み")}、${link("react.dev/reference/react/useState","useState")}</p>` };

HELP.we32 = e => { e.innerHTML = `<p>「果物かご」を、<b>空っぽの状態から公開まで</b>進めます。</p>
<p><b>1. 準備</b></p><p>${link("nodejs.org/","Node.js")} の LTS 版を入れます。次に、ターミナル(Windows は PowerShell など)で、作りたい場所に移動して打ちます。</p>${code("npm create vite@latest")}
<p>質問には、こう答えます。名前は <code>kago</code>、種類は <b>React</b>、言葉は <b>JavaScript</b>。ほかの質問は、最初に選ばれている答えのままで大丈夫です。<b>言葉は、最初は TypeScript が選ばれている</b>ので、矢印キーで変えてください。終わったら、次を打ちます。(すぐに入れて始めるかを聞かれて「Yes」にした時は、もう動いています。)</p>${code(`cd kago
npm install
npm run dev`)}<p>出てきた <code>http://localhost:5173/</code> を開くと、見本の画面が出ます。止める時は Ctrl + C です。<b>この住所は、自分のパソコンの中だけ</b>で、人には見えません。</p>
<p><b>2. 書く</b></p><p><code>src/App.jsx</code> の中身を全部消して、これに変えます。保存すると、画面がすぐ変わります。</p>${code(`import { useState }
  from "react";

function Title() {
  return <h1>果物かご</h1>;
}

function Row(props) {
  return (
    <p>
      {props.name}
      {props.n}個
      <button
        onClick={props.add}>
        1つ足す
      </button>
    </p>
  );
}

function Total(props) {
  return (
    <p>合計{props.sum}個</p>
  );
}

function App() {
  const [ringo, setRingo] =
    useState(2);
  const [mikan, setMikan] =
    useState(0);
  return (
    <main>
      <Title />
      <Row name="りんご"
        n={ringo} add={() =>
        setRingo(ringo + 1)}
      />
      <Row name="みかん"
        n={mikan} add={() =>
        setMikan(mikan + 1)}
      />
      <Total
       sum={ringo + mikan} />
    </main>
  );
}

export default App;`,[27,28,29,30,43])}
<p>部品は3つと、まとめ役の App です。<b>数を覚えるのは App だけ</b>。行にも合計にも必要なので、両方の親が持ちます。合計は state にせず、毎回計算します。</p>
<p><b>3. 公開する</b></p>${code(`npm run build
npm run preview`)}<ol><li><code>build</code> で、公開用の <code>dist</code> フォルダができます。<code>preview</code> で、動くか確かめます。</li><li>${link("app.netlify.com/drop","Netlify Drop")} を開き、<b><code>dist</code> フォルダだけ</b>を置きます。</li><li>登録せずに置くと、仮の合言葉で守られた状態です。人に見せるには、登録して自分の物にします。</li><li>登録した後も、設定によっては自分だけに見えます。<b>ログインしていない別のブラウザで開き、本当に見えるか</b>を確かめます。</li><li>URL を1人に送り、使ってもらいます。</li></ol>
<p style="border:2px solid var(--gold);border-radius:10px;padding:8px 12px"><b>公開の前に:</b> 公開した物は、だれでも中身を読めます。名前、住所、パスワード、秘密の鍵は、コードのどこにも書きません。</p>
<p><b>4. うまくいかない時</b></p><ul><li><b>画面が真っ白:</b> F12 のコンソールの赤い文を読みます。</li><li><b><code>dist</code> の <code>index.html</code> を押して開くと白い:</b> ふつうです。<code>preview</code> か、公開した URL で見ます。</li><li><b>押す前に動く、または止まらない:</b> <code>onClick={add()}</code> とカッコを付けていませんか。渡すのは <code>add</code> だけです。</li><li><b>GitHub Pages で真っ白:</b> <code>vite.config.js</code> に <code>base: "/置き場の名前/"</code> が必要です。</li></ul>
<p class="note">元の説明(英語): ${link("vite.dev/guide/static-deploy.html","Vite 公開のしかた")}、${link("docs.netlify.com/start/quickstarts/netlify-drop-quickstart/","Netlify Drop")}。2026年12月に、React 19 と Vite 8 で動かして確かめました。</p>` };

HELP.we33 = e => { e.innerHTML = `<p>React は、<b>たい焼き屋</b>です。</p>
<table><tr><th>たい焼き屋で</th><th>React では</th></tr><tr><td>たい焼きの型。1つあれば、何匹でも焼ける</td><td><b>部品</b>(コンポーネント)</td></tr><tr><td>「これは、あんこ」「これは、クリーム」と渡す具</td><td><b>props</b>: 親から渡される物</td></tr><tr><td>それぞれのたい焼きの、今の温かさ</td><td><b>state</b>: 自分で覚えている物</td></tr><tr><td>店長が「残り3匹」の札を書きかえる</td><td><code>set○○</code> で state を変える</td></tr><tr><td>札を見て、店員が棚を並べ直す</td><td><b>描き直し</b>: 数に合わせて画面が変わる</td></tr></table>
<p><b>店の失敗で考える</b></p><ul><li>たい焼きが、自分で具を入れかえようとした → props は、受け取った側が変えてはいけません。「変えて」と親に頼みます。</li><li>「残り3匹」の札を、2か所に置いた → 片方だけ書きかえて、食い違いました。<b>同じことを、2か所で覚えない</b>のが約束です。</li><li>「全部で何匹」の札も作った → いりません。数えればわかる物は、毎回数えます。</li><li>店長に言わず、こっそり棚から1匹取った → 札が変わらないので、だれも気づきません。<code>set○○</code> を使わずに中身を変えた時と同じです。</li></ul>
<p><b>たとえの限界:</b> 本物の店員は棚を全部並べ直しますが、React は前と見比べて、<b>違う所だけ</b>に手を触れます。</p>
<p><b>豆知識:</b> 部品の名前は、必ず<b>大文字</b>で始めます。<code>&lt;button&gt;</code> は HTML の部品、<code>&lt;Button&gt;</code> は自分で作った部品。React は、最初の1文字で見分けています。小文字にすると、画面には何も出ず、コンソールに注意が出るだけです。</p>
<p><b>やってみる:</b> よく使うアプリの画面を見て、<b>同じ型で焼かれた物</b>を探してください。投稿、商品、曲の一覧。具だけが違うたい焼きが、ずらりと並んでいます。</p>` };

HELP.we34 = e => { const C = `function App() {
  const [n, setN] =
    useState(0);
  return (
    <button onClick={() =>
      setN(n + 1)}>
      灯り {n}
    </button>
  );
}`;
  const S = [[[0],"","0","","<b>最初の1回。</b>React が、App という関数を呼びました。"],
    [[1,2],"0","0","","<b>覚える場所ができました。</b>場所は、関数の中ではなく、<b>React の側</b>にあります。最初の値は 0 です。"],
    [[3,4,5,6,7,8],"0","0","灯り 0","<b>画面を返しました。</b>n は 0 なので「灯り 0」。React が、初めて画面に描きます。"],
    [[5],"0","0 → 1","灯り 0","<b>押されました。</b><code>setN(0 + 1)</code> で「次は 1 で」と頼みます。<b>今の n は、まだ 0 のまま</b>。すぐには変わりません。"],
    [[0],"","1","灯り 0","<b>React が、App をもう一度、頭から呼びます。</b>これが「描き直し」です。前の回の n は、もう使いません。"],
    [[1,2],"1","1","灯り 0","<b>今度の n は 1 です。</b><code>useState(0)</code> の 0 は、最初だけ。2回目からは、覚えていた値をくれます。"],
    [[6],"1","1","灯り 0","<b>新しい画面「灯り 1」を返しました。</b>React が、前の画面と見比べます。違うのは、数字だけです。"],
    [[6],"1","1","灯り 1","<b>違う所だけを書きかえました。</b>ボタンは作り直していません。あなたは「画面を書きかえて」と、どこにも書いていません。"]];
  steps(e, S.length, i => { const s = S[i];
    return `<p class="note">${i+1} / ${S.length}　光っている行を、今、見ています。</p>${code(C,s[0])}<div class="zbox"><div>今の回の n<b>${s[1]}</b></div><div>Reactの記憶<b>${s[2]}</b></div></div><div class="app"><span>画面</span><b style="font-size:1.3rem;min-height:1.6em">${s[3]||"(まだ何もない)"}</b></div><p aria-live="polite">${s[4]}</p>${i===S.length-1?"<p><b>記憶が変わる → 関数を呼び直す → 違う所だけ描く。</b>どんなに大きなアプリも、この輪が回っています。</p>":""}` }) };

HELP.we35 = e => { let a = 0, b = 0;
  e.innerHTML = `<p>同じ「押すと増える」でも、書き方で考え方が変わります。</p>
<p><b>1. JavaScript だけと、React</b></p><p>JavaScript だけの場合</p>${code(`let n = 0;
btn.onclick = () => {
  n = n + 1;
  out.textContent = n;
};`,[3])}<p>React の場合</p>${code(`const [n, setN] =
  useState(0);
return <button onClick=
  {() => setN(n + 1)}>
  {n}</button>;`,[3])}
<table><tr><th></th><th>JavaScript だけ</th><th>React</th></tr><tr><th>書くこと</th><td>画面の<b>変え方</b></td><td>その数の時の<b>画面</b></td></tr><tr><th>書き忘れ</th><td>画面が古いまま残る</td><td>起きにくい</td></tr><tr><th>向く物</th><td>小さなページ</td><td>変わる所が多いアプリ</td></tr></table><p>ボタン1つなら、React はいりません。<b>書きかえる所が増えて、つらくなった時</b>に使います。</p>
<p><b>2. props と state</b></p><table><tr><th></th><th>props</th><th>state</th></tr><tr><th>決める人</th><td>親の部品</td><td>自分</td></tr><tr><th>変える時</th><td>親に頼む</td><td><code>set○○</code></td></tr><tr><th>例</th><td>果物の名前</td><td>果物の個数</td></tr></table>
<p><b>3. 続けて2回足す</b></p><p>押して比べてください。</p><div class="app"><div class="part"><code>setN(n + 1)</code> を2行<span class="row"><b id="zres">0</b><button id="zb">押す</button></span></div><div class="part"><code>setN(x =&gt; x + 1)</code> を2行<span class="row"><b id="zres2">0</b><button id="zn">押す</button></span></div></div><p>上は<b>1しか増えません</b>。その回の n は変わらないので、「次は1で」と同じことを2回頼んだだけです。下は「届いた値に1足して」と頼むので、2増えます。<span class="note">(この見本は、React の決まりを真似て作ってあります。)</span></p>
<p><b>4. 一覧に足す</b></p><table><tr><th>書き方</th><th>画面は？</th></tr><tr><td><code>list.push("桃");</code><br><code>setList(list);</code></td><td>× 変わらない。同じ一覧なので、React が「変化なし」と見る</td></tr><tr><td><code>setList(</code><br><code>&nbsp;[...list, "桃"]);</code></td><td>○ 変わる。新しい一覧を作って渡した</td></tr></table>
<p><b>5. 覚えるか、計算するか</b></p><table><tr><th>物</th><th>state にする？</th></tr><tr><td>りんごの個数</td><td>○ 押すと変わり、ほかからは計算できない</td></tr><tr><td>合計</td><td>× 個数から計算できる</td></tr><tr><td>題名</td><td>× ずっと変わらない</td></tr></table>
<p><b>コツ:</b> 「ずっと同じ？」「親からもらえる？」「計算で出せる？」と聞きます。<b>1つでも「はい」なら、state ではありません。</b></p>
<p class="note">コツの元(英語): ${link("react.dev/learn/thinking-in-react","React公式 Reactの考え方")}</p>`;
  $("#zb").onclick = () => { const n = a; a = n + 1; a = n + 1; $("#zres").textContent = a };
  $("#zn").onclick = () => { b = b + 1; b = b + 1; $("#zres2").textContent = b } };

HELP.we37 = e => { const F = [["りんごの個数",1,"りんごを足しても、数がずっと同じです。だれも覚えていません。"],["合計の個数",0,"りんごを足したのに、合計は古いまま。同じ記憶が2つに分かれ、<b>食い違いました</b>。計算で出せる物は？"],["題名「雨の果物かご」",0,"題名は、いつまでも変わりません。変わらない物まで抱えて、重くなっています。"],["みかんの個数",1,"みかんを足しても、数がずっと同じです。だれも覚えていません。"],["かごが空かどうか",0,"果物が入ったのに「空です」と言い張ります。個数を見れば、わかる物では？"]];
  let on = F.map(()=>true), msg = "", win = false;
  const draw = foc => { const k = on.filter(Boolean).length;
    e.innerHTML = `<div class="manga"><div>${sprite(byId("we3"))}<p>「ぜんぶ覚えていたい。忘れるのが、こわいんだ」</p></div><div><p>分かれるたびに、同じ記憶を写す。雨の夜、スライムは<b>${k}つ</b>の記憶で、${win?"体が軽い":"体が重い"}。</p></div></div>
<p><b>ゲーム:</b> 果物かごのアプリを動かします。<b>本当に覚えておく物(state)だけ</b>を残し、いらない記憶を押して手放してください。</p>
<div style="display:grid;gap:6px">${F.map((f,i)=>`<button data-f="${i}" aria-pressed="${on[i]}" ${win?"disabled":""} style="display:flex;justify-content:space-between;gap:8px;text-align:left;${on[i]?"":"opacity:.5;text-decoration:line-through"}"><span>${f[0]}</span><span>${on[i]?"覚える":"手放す"}</span></button>`).join("")}</div>
<p role="status">${msg||"「ずっと同じ？」「ほかの記憶から計算できる？」と、1つずつ聞いてみましょう。"}</p>${win?"":`<div class="row"><button class="primary" id="zn">アプリを動かす</button></div>`}
<div class="manga"><div class="${win?"lit":""}"><p>${win?"りんごを1つ足す。合計も、空の知らせも、ひとりでにそろった。":"かごの前で、画面が止まっている。"}</p></div><div class="${win?"lit":""}">${sprite(byId("we3"))}<p>${win?"「手放したのに、なにも失くしていない」":"「……」"}</p></div></div>
${win?`<p><b>覚えるのは、いちばん少なく。残りは、そこから計算する。</b>記憶が1か所にあれば、何度分かれても、食い違いません。</p><div class="row"><button id="zre">もう一度</button></div>`:""}`;
    e.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { const i = +b.dataset.f; on[i] = !on[i]; msg = ""; draw(`[data-f="${i}"]`) });
    if (!win) $("#zn").onclick = () => { const x = F.findIndex((f,i)=>on[i]!==!!f[1]); win = x < 0; msg = win ? "<b>軽やかに、動き出しました。</b>" : `<b>うまく動きません。</b>${F[x][2]}`; draw(win ? "#zre" : "#zn") };
    if (win) $("#zre").onclick = () => { on = F.map(()=>true); msg = ""; win = false; draw('[data-f="0"]') }; if (foc) $(foc).focus() };
  draw() };
}
