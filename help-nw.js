/* ネットワーク・アルゴリズム: 教え方の中身。書き方は設計図を参照 */
{
const {HELP, $, byId, sprite, esc} = window.RQZ;

/* ---------- この分野で使い回す小さな部品(help-py.js から写した) ---------- */
/* 1手ずつ進める。view(i) が i 手目の見た目を返す。n は手の数 */
const steps = (e, n, view) => { let i = 0;
  const draw = foc => { e.innerHTML = view(i) + `<div class="row"><button id="zb">戻る</button><button class="primary" id="zn">${i===n-1?"最初から":"1手進める"}</button></div>`;
    $("#zb").disabled = !i; $("#zb").onclick = () => { i--; draw(i ? "#zb" : "#zn") }; $("#zn").onclick = () => { i = (i+1)%n; draw("#zn") }; if (foc) $(foc).focus() };
  draw() };
/* コードやエラー文を1行ずつ並べる。on は光らせる行、er は赤い行(どちらも0から数える) */
const code = (t, on=[], er=[]) => `<pre class="zcode">${t.split("\n").map((l,k)=>`<span class="${on.includes(k)?"on":er.includes(k)?"er":""}">${esc(l)||" "}</span>`).join("")}</pre>`;
const link = (u, t) => `<a href="https://${u}" target="_blank" rel="noopener">${t}</a>`;
/* 質問に答えて進むゲーム。Q = [問題のHTML, [選択肢], 正解の番号, 正解の説明, 外れの手がかり] */
const quiz = (e, m, Q, first, win) => { let at = 0, msg = "", ok = false;
  const draw = foc => { const end = at === Q.length, q = Q[at];
    e.innerHTML = `<div class="manga"><div>${sprite(m)}<p>${first[0]}</p></div><div><p>${first[1]}</p></div></div>
${end ? "" : `<p><b>ゲーム(${at+1} / ${Q.length})</b></p>${q[0]}<div class="row">${q[1].map((t,i)=>`<button data-q="${i}" ${ok?"disabled":""}>${esc(t)}</button>`).join("")}</div>`}<p role="status">${msg}</p>${ok?`<div class="row"><button class="primary" id="zn">次へ進む</button></div>`:""}
<div class="manga"><div class="${end?"lit":""}"><p>${end?win[0]:`灯りは、まだ${at}個。`}</p></div><div class="${end?"lit":""}">${sprite(m)}<p>${end?win[1]:"「……」"}</p></div></div>${end?`<p>${win[2]}</p><div class="row"><button id="zre">もう一度</button></div>`:""}`;
    e.querySelectorAll("[data-q]").forEach(b => b.onclick = () => { ok = +b.dataset.q === q[2]; msg = ok ? `<b>正解。</b>${q[3]}` : `<b>おしい。</b>${q[4]}`; draw(ok ? "#zn" : `[data-q="${b.dataset.q}"]`) });
    if (ok) $("#zn").onclick = () => { at++; ok = false; msg = ""; draw(at === Q.length ? "#zre" : '[data-q="0"]') };
    if (end) $("#zre").onclick = () => { at = 0; draw('[data-q="0"]') }; if (foc) $(foc).focus() };
  draw() };

/* ========== nw1 パケットン: URLから画面が出るまでの流れ ========== */
HELP.nw11 = e => { e.innerHTML = `<p>ページは、パソコンの中に最初からあるわけではありません。<b>遠くの機械(サーバー)に「ください」と頼み、届いた材料を手元で組み立てています。</b>そのために、4つの仕事が順番に起きます。</p>
<table><tr><th>順番</th><th>なぜ必要？</th></tr><tr><th>1 DNS</th><td>通信は <code>example.com</code> という名前ではなく、数字の住所(<b>IPアドレス</b>)に向けて送るから。名前から住所を調べる</td></tr><tr><th>2 接続</th><td>相手が本当に返事をするか、先に確かめたいから。<code>https</code> なら、本物の相手かどうかも確かめて、中身を暗号にする</td></tr><tr><th>3 やりとり</th><td>何が欲しいかを伝え(<b>リクエスト</b>)、返事をもらう(<b>レスポンス</b>)</td></tr><tr><th>4 表示</th><td>届くのは絵ではなく文字の設計図だから。ブラウザが読んで、画面に描く</td></tr></table>
<p><b>大事な決まり: 前の仕事が終わらないと、次へ進めません。</b>住所がわからなければ、接続できません。接続できなければ、頼めません。だから、「どこまで進んだか」がわかれば、原因の場所も絞れます。</p>
<p><b>URLの読み方</b></p>${code("https://example.com/fruit")}
<table><tr><th>部分</th><th>使う仕事</th></tr><tr><td><code>https</code></td><td>2 接続。暗号にして話す、という約束</td></tr><tr><td><code>example.com</code></td><td>1 DNS。サーバーの名前</td></tr><tr><td><code>/fruit</code></td><td>3 やりとり。サーバーの中の、どのページか</td></tr></table>
<p>名前をまちがえると1番で止まり、後ろをまちがえると3番で「404」が返ります。<b>同じ「開けない」でも、止まった場所が違うのです。</b></p>
<p><b>1回では終わりません。</b>最初に届くのはHTMLだけです。その中に「この画像も使う」と書いてあれば、ブラウザはまた頼みに行きます。1つのページで何十回も頼むことは、珍しくありません。</p>
<p class="note">元の説明(英語): ${link("developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work","MDN「ブラウザーの仕組み」")}</p>` };

HELP.nw12 = e => { e.innerHTML = `<p>ブラウザの<b>開発者ツール</b>で、本物の通信を見ます。Chrome と Edge での手順です。見るだけなので、何も壊れません。</p>
<ol><li><b>開く。</b>ページの上で右クリックし、「検証」を選びます。上に並ぶ名前から「ネットワーク(Network)」を選びます。</li><li><b>読み込み直す。</b>開いた後の通信だけが記録されるので、ページを再読み込みします。</li><li><b>一番上の行を押す。</b>たいてい、これが最初のHTMLです。</li><li><b>「ヘッダー(Headers)」を見る。</b>頼んだURLと、返ってきた番号があります。</li><li><b>「タイミング(Timing)」を見る。</b>時間がかかった場所がわかります。</li></ol>
<p><b>ヘッダーの中身は、こんな文です。</b></p>${code("頼んだ文(リクエスト)\nGET /fruit HTTP/1.1\nHost: example.com\n\n返事(レスポンス)\nHTTP/1.1 200 OK\nContent-Type: text/html",[1,5])}
<p>GET は「ください」、200 は「うまくいきました」です。新しい通信方式では形が少し変わりますが、伝える内容は同じです。</p>
<p><b>番号は、最初の1けたで読めます。</b></p><table><tr><th>番号</th><th>意味</th></tr><tr><th>200台</th><td>成功。200 は「はい、どうぞ」</td></tr><tr><th>300台</th><td>別の場所を見て。301 は引っ越し、304 は「前にあげた物がそのまま使える」</td></tr><tr><th>400台</th><td>頼み方に問題がある。403 は見る許可がない、404 は見つからない</td></tr><tr><th>500台</th><td>サーバーの中で問題が起きた。500、503 など</td></tr></table>
<p><b>タイミングの言葉</b></p><table><tr><th>英語</th><th>していること</th></tr><tr><td>DNS Lookup</td><td>名前から住所を調べている</td></tr><tr><td>Initial connection</td><td>つないでいる。SSL は暗号の準備</td></tr><tr><td>Waiting (TTFB)</td><td>最初のひとかけらを待っている。長ければ、サーバーの仕事が遅いか、距離が遠い</td></tr><tr><td>Content Download</td><td>中身を受け取っている。長ければ、物が大きいか、回線が遅い</td></tr></table>
<p><b>失敗をわざと起こす</b></p><ul><li><b>名前が見つからない:</b> <code>https://nai-namae.example</code> を開きます。<code>.example</code> は説明用に取ってある名前なので、本物のサイトには当たりません。</li><li><b>404:</b> 知っているサイトのURLの最後に <code>/nai-page</code> を足します。サイトによっては、専用の案内ページが出ます。その時も、ネットワークの欄には 404 と出ることが多いです。</li></ul>
<p><b>うまく見えない時:</b> DNSや接続の行が出ないのは、前に調べた住所や、つないだままの線を使い回しているからです。故障ではありません。「キャッシュを無効化(Disable cache)」にチェックすると、保存した物を使わずに取り直します。</p>
<p><b>さらに奥へ:</b> つなぐ時は「聞こえますか」「聞こえます。そちらは？」「聞こえます」と3回やりとりします(TCP)。その後、暗号の準備があり、TLS 1.3 なら1往復、1つ前の 1.2 なら2往復です。新しい HTTP/3 では、この2つをまとめて行います。</p>
<p class="note">元の説明(英語): ${link("developer.chrome.com/docs/devtools/network/reference","Chrome のネットワーク欄の説明")}、${link("developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status","MDN 番号の一覧")}</p>` };

HELP.nw14 = e => { const W = ["あなた","DNS","サーバー"];
  const S = [[[0],"https://example.com/fruit","アドレス欄にURLを入れて、Enterを押しました。ここから、ふだんは見えない所を通ります。"],
    [[0],"約束  https\n名前  example.com\n場所  /fruit","<b>URLを3つに分けます。</b>使う場面が違うからです。まず使うのは、真ん中の名前です。"],
    [[0,1],"→ example.com の住所は？\n← 192.0.2.10 です","<b>DNSに聞きます。</b>名前が、数字の住所に変わりました。前に聞いて覚えていれば、ここは飛ばします。"],
    [[0,2],"→ 聞こえますか\n← 聞こえます。そちらは？\n→ 聞こえます","<b>つなぎます。</b>3回のやりとりで、おたがいに声が届くと確かめます。"],
    [[0,2],"→ 暗号で話しましょう\n← 証明書と、鍵の材料です\n→ 確かめました","<b>暗号の準備です。</b>本物の example.com か確かめます。この後の中身は、途中の人には読めません。"],
    [[0,2],"→ GET /fruit\n   (ください)","<b>リクエスト。</b>ここで初めて、欲しいページを伝えます。"],
    [[0,2],"← 200 (うまくいった)\n← 小包1 <h1>ぶど\n← 小包2 う</h1>\n← 小包3 <img src=…","<b>レスポンス。</b>番号の後に、HTMLが小さく分かれて届きます。"],
    [[0,2],"見つけた: 画像が必要\n→ GET /budou.png\n← 200 画像","<b>もう一度頼みます。</b>HTMLを読む途中で、画像の名前を見つけました。同じ線を使って頼めます。"],
    [[0],"文字の設計図を読む\n→ 置く場所を決める\n→ 色をぬる","<b>描きます。</b>ぶどうのページが画面に出ました。ここまで、速ければ1秒もかかりません。"]];
  steps(e, S.length, i => { const s = S[i];
    return `<div class="zbox">${W.map((w,k)=>`<div style="${s[0].includes(k)?"background:var(--gold);color:#1d2433;border-color:var(--gold)":"opacity:.45"}">${w}</div>`).join("")}</div><p class="note">${i+1} / ${S.length}　光っている所どうしが、話しています。</p>${code(s[1])}<p aria-live="polite">${s[2]}</p>${i===S.length-1?"<p><b>つながらない時は、この順番のどこかで止まっています。</b>後ろへ進めたなら、その前は全部うまくいった証拠です。</p>":""}` }) };

HELP.nw15 = e => { const w = t => `<code style="overflow-wrap:anywhere">${t}</code>`; e.innerHTML = `<p>どれも「ページが開けない」ですが、<b>進めた距離</b>が違います。</p>
<table><tr><th>止まった所</th><th>画面の言葉と、進めた所</th></tr><tr><th>住所調べ</th><td>${w("DNS_PROBE_FINISHED_NXDOMAIN")}<br>○まだどこにも着いていない</td></tr><tr><th>接続(断られた)</th><td>${w("ERR_CONNECTION_REFUSED")}<br>●住所はわかった → 受け付ける相手がいない</td></tr><tr><th>接続(返事なし)</th><td>${w("ERR_CONNECTION_TIMED_OUT")}<br>●住所はわかった → 待っても返事がない</td></tr><tr><th>ページ探し</th><td>${w("404")}<br>●住所 ●接続 → その場所に物がない</td></tr><tr><th>サーバーの中</th><td>${w("500")}<br>●住所 ●接続 ●頼めた → 作る途中で失敗した</td></tr></table><p class="note">上の3つはChromeの言葉です。ほかのブラウザでは、文が変わります。</p>
<p><b>特にまちがえやすい2つ</b></p><table><tr><th></th><th>名前が見つからない</th><th>404</th></tr><tr><th>サーバーに着いた？</th><td>着いていない</td><td><b>着いている</b></td></tr><tr><th>返事をしたのは</th><td>DNS</td><td>サーバー</td></tr><tr><th>見直す所</th><td>URLの前のほう(名前)</td><td>URLの後ろのほう(場所)</td></tr><tr><th>果物屋なら</th><td>店が見つからない</td><td>店はあるが、品物がない</td></tr></table>
<p><b>直す人の違い</b></p><table><tr><th></th><th>400台</th><th>500台</th></tr><tr><th>問題がある側</th><td>頼んだ側</td><td>サーバー側</td></tr><tr><th>自分のサイトなら</th><td>リンクやURLを見る</td><td>サーバーの記録(ログ)を見る</td></tr><tr><th>人のサイトなら</th><td>URLを直す</td><td>時間を置いて、待つ</td></tr></table>
<p><b>確かめ方の違い</b></p><table><tr><th>迷う確かめ方</th><th>絞れる確かめ方</th></tr><tr><td>何度も再読み込みする</td><td>別のサイトが開くか、1回だけ試す</td></tr><tr><td>全部の設定を変える</td><td>前から順に、1つずつ確かめる</td></tr><tr><td>「ネットが壊れた」と言う</td><td>「住所はわかったが、接続で止まった」と言う</td></tr></table>
<p><b>コツ:</b> <b>番号(404や500)が出たら、通信はできています。</b>Wi-Fiを疑うのは、番号が出ない時です。</p>` };

HELP.nw16 = e => { let k = 0;
  const Q = ["別のサイトは開く？","サイトの名前は見つかった？","番号の返事は来た？"];
  const F = [["どこも開かない",["いいえ"],"自分の側。Wi-Fiや回線","Wi-Fiを切ってつなぎ直す。スマホの回線でも試す"],
    ["名前が見つからない",["はい","いいえ"],"サイト名か、DNS","名前のつづりを1文字ずつ見る"],
    ["ずっと待たされる",["はい","はい","いいえ"],"接続。相手のサーバーか、途中の道","別の回線で開く。そこでもだめなら、待つ"],
    ["404と出た",["はい","はい","はい、404"],"URLの後ろのほう","トップページへ戻り、そこからたどる"],
    ["500と出た",["はい","はい","はい、500"],"サーバーの中","人のサイトなら待つ。自分の物ならログを読む"]];
  const draw = foc => { const f = F[k];
    e.innerHTML = `<p>最後に手に入るのは、下のような<b>「原因しぼりメモ」</b>です。質問はたった3つ。症状を押すと、メモの中身が変わります。</p>
<div class="row">${F.map((x,i)=>`<button data-k="${i}" aria-pressed="${i===k}">${x[0]}</button>`).join("")}</div>
<div class="app" role="status"><b>原因しぼりメモ</b><table>${Q.map((q,i)=>`<tr${f[1][i]?"":' style="opacity:.35"'}><td>${i+1}. ${q}</td><td><b>${f[1][i]||"聞かなくてよい"}</b></td></tr>`).join("")}<tr><td>あやしい所</td><td style="background:var(--gold);color:#1d2433"><b>${f[2]}</b></td></tr><tr><td>次にすること</td><td>${f[3]}</td></tr></table></div>
<p>「いいえ」が出たら、そこで質問は終わりです。<b>その前までは無事だった</b>、とわかるからです。</p>
<p><b>逆にたどると、進め方はこうです。</b></p><ol><li>確かめる順番を、何も見ずに3段階で書ける。</li><li>その前に、わざと2種類の失敗を起こし、違いを言う。</li><li>その前に、うまくいく時の流れを図に描く。</li><li>その前に、本物の通信を1回見る。<b>ここが出発点です。</b></li></ol>
<p><b>軽く始めるなら:</b> 今日は、紙に箱を3つ描いて「自分」「DNS」「サーバー」と書き、矢印を引くだけ。3分で終わります。</p>`;
    e.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { k = +b.dataset.k; draw(`[data-k="${k}"]`) }); if (foc) $(foc).focus() };
  draw() };

HELP.nw17 = e => quiz(e, byId("nw1"), [
  ["<p>手紙のあて先は <code>example.com</code>。でも、配達に使えるのは数字の住所だけ。<b>最初に、どこへ行く？</b></p>",["サーバー","DNS","画面"],1,"名前を住所に変えるのが、DNSの仕事です。","まだ住所がわかりません。教えてくれるのは、だれでしょう？"],
  ["<p>サーバーに着いた。返事には <b>404</b> とある。<b>手紙は、届いていた？</b></p>",["届いていた","届いていない"],0,"返事が来たのは、着いた証拠です。頼んだページが、そこになかっただけでした。","着いていないなら、この返事はだれが書いたのでしょう？"],
  ["<p>もう1通は「サイトが見つかりません」。番号はない。<b>見直すのは？</b></p>",["URLの後ろのほう","画面の明るさ","サイトの名前"],2,"番号がなく、名前が見つからないなら、最初の住所調べで止まっています。","いちばん最初の仕事で止まりました。その時に使うのは、URLのどの部分？"]],
  ["「返事のない手紙を、3通あずかっているんだ」","雨の郵便局。濡れた封筒が、止まった場所を教えてほしそうにしている。"],
  ["3つの窓に、灯りがともった。","「届かなかったんじゃない。途中で、待っていたんだね」","<b>名前を調べる。つなぐ。頼む。</b>どこまで進んだかを聞けば、声が濡れている場所は見つかります。"]);

/* ========== nw2 サガシモグラ: 探索と並べ替え ========== */
HELP.nw21 = e => { e.innerHTML = `<p>速い探し方の秘密は、急いで見ることではありません。<b>1回見ただけで、見なくてよい物をたくさん捨てること</b>です。</p>
<p><b>半分ずつ探す方法(二分探索)の仕組み</b></p><ol><li>小さい順に並んだ列の、真ん中を見る。</li><li>探す数のほうが大きければ、真ん中より左には絶対にない。左を全部捨てる。</li><li>残った中の真ん中を見る。これを繰り返す。</li></ol>
<p><b>なぜ、並んでいないと使えないのか:</b> 「左には絶対にない」と言えるのは、<b>左が全部小さいと決まっているから</b>です。ばらばらなら、捨てた側に答えがいるかもしれません。</p>
<p><b>なぜ、データが増えても平気なのか:</b> 1回で半分になるので、2倍に増えても、もう1回多く見るだけです。</p>
<table><tr><th>データの数</th><th>順番に(最大)</th><th>半分ずつ(最大)</th></tr><tr><th>10</th><td>10回</td><td>4回</td></tr><tr><th>100</th><td>100回</td><td>7回</td></tr><tr><th>1,000</th><td>1,000回</td><td>10回</td></tr><tr><th>100万</th><td>100万回</td><td>20回</td></tr></table>
<p><b>この「増え方」を、計算量と呼びます。</b></p><table><tr><th>書き方</th><th>データが10倍になると</th></tr><tr><td><code>O(1)</code></td><td>変わらない</td></tr><tr><td><code>O(log n)</code></td><td>3、4回増えるだけ。半分ずつ探す</td></tr><tr><td><code>O(n)</code></td><td>10倍。順番に探す</td></tr><tr><td><code>O(n log n)</code></td><td>10倍より少し多い。速い並べ替え</td></tr><tr><td><code>O(n²)</code></td><td>100倍。総当たりの並べ替え</td></tr></table>
<p><b>速い並べ替えの仕組み:</b> 並んだ列が2つあれば、先頭どうしを比べて小さいほうを取るだけで、1つの並んだ列にできます。そこで、1個ずつになるまで分けてから、2つずつ合わせます。これが<b>マージソート</b>です。全部の組を比べずにすむので、速いのです。</p>` };

HELP.nw22 = e => { e.innerHTML = `<p>2つの探し方を自分で書き、回数を数えます。</p>
<p><b>1. 順番に探す</b></p>${code(`def linear(xs, goal):
    count = 0
    for x in xs:
        count += 1
        if x == goal:
            break
    return count`)}
<p><b>2. 半分ずつ探す</b></p>${code(`def binary(xs, goal):
    lo = 0
    hi = len(xs) - 1
    count = 0
    while lo <= hi:
        count += 1
        mid = (lo + hi) // 2
        if xs[mid] == goal:
            break
        if xs[mid] < goal:
            lo = mid + 1
        else:
            hi = mid - 1
    return count`,[6])}
<table><tr><th>部分</th><th>意味</th></tr><tr><td><code>lo</code> と <code>hi</code></td><td>まだ捨てていない範囲の、左端と右端</td></tr><tr><td><code>//</code></td><td>割り算をして、小数を切り捨てる。場所の番号は整数だから</td></tr><tr><td><code>lo &lt;= hi</code></td><td>探す場所が、まだ1つ以上ある間</td></tr><tr><td><code>mid + 1</code></td><td>今見た場所は、もう調べたので外す</td></tr></table>
<p><b>3. 10倍ずつ増やして比べる</b></p>${code(`ns = [10, 100, 1000, 10000]
for n in ns:
    xs = list(range(n))
    goal = n - 1
    a = linear(xs, goal)
    b = binary(xs, goal)
    print(n, a, b)`)}
<p>結果はこうなります。右の数だけが、ほとんど増えません。</p>${code("10 10 4\n100 100 7\n1000 1000 10\n10000 10000 14")}
<p><b>4. うまくいかない時</b></p><ul><li><b>終わらない:</b> <code>lo = mid</code> と書いていませんか。範囲が縮まず、同じ所を回り続けます。<code>Ctrl + C</code> で止められます。</li><li><b>最後の1個が見つからない:</b> <code>lo &lt; hi</code> になっていると、残り1個の時に調べずに終わります。</li><li><b>あるはずの物が見つからない:</b> 列が並んでいません。先に <code>sorted(xs)</code> で並べます。</li></ul>
<p><b>5. 本番では、用意された道具を使う</b></p>${code(`import bisect as bs

yen = [80, 120, 300, 500]
i = bs.bisect_left(yen, 300)
found = (i < len(yen)
         and yen[i] == 300)
print(i, found)  # 2 True`)}<p><code>bisect_left</code> が返すのは「入れるならここ」という場所です。その数がなくても場所は返るので、最後に本当に同じか確かめます。</p>
<p><b>さらに奥へ:</b> 並べ替えは <code>sorted</code> にまかせます。もともと並んでいる部分をうまく使う、Timsort という方法が土台です。同じ値どうしの順番も変わりません(<b>安定ソート</b>)。だから「名前順にしてから、値段順にする」と、同じ値段の中は名前順のままです。</p>
<p class="note">元の説明(英語): ${link("docs.python.org/3/library/bisect.html","bisect")}、${link("docs.python.org/3/howto/sorting.html","並べ替えの HOWTO")}</p>` };

HELP.nw23 = e => { e.innerHTML = `<p>八百屋の倉庫で、<b>ちょうど300グラムのりんご</b>を探します。</p>
<table><tr><th>倉庫で</th><th>プログラムでは</th></tr><tr><td>手前から1個ずつ、はかりに載せる</td><td><b>線形探索</b>: 順番に探す</td></tr><tr><td>軽い順に並んだ棚の、真ん中を載せる。250グラムなら、そこより左は見ない</td><td><b>二分探索</b>: 半分ずつ探す</td></tr><tr><td>軽い順に並べておく</td><td><b>並べ替え</b>(ソート)</td></tr><tr><td>りんごが10倍届いた日、仕事は何倍になる？</td><td><b>計算量</b>: 増え方を表す</td></tr></table>
<p><b>並べ替えは、2本の列を1本にする遊び</b></p><p>軽い順に並んだ、りんごの列が2本あります。先頭の2個だけを比べて、軽いほうを新しい列へ。また先頭どうしを比べます。後ろのりんごは、一度も見なくて大丈夫。これを繰り返すのが<b>マージソート</b>です。</p>
<p><b>倉庫の失敗で考える</b></p><ul><li>箱から出したばかりの、ばらばらのりんごを真ん中から探した → 並んでいないので、捨てた側に答えがいました。</li><li>たった5個を探すのに、まず全部を並べた → 端から見たほうが早く終わりました。</li><li>毎日100回も探すのに、毎回端から見ている → 最初に1回並べておけば、後がずっと楽です。</li><li>値札を<b>文字</b>として並べた → 「10、2、9」の順になりました。文字は、左の1文字目から比べるからです。</li></ul>
<p><b>豆知識:</b> 二分探索は、短いのに書きまちがえやすいことで有名です。プログラミング言語 Java に入っていた物にも、とても大きなデータでだけ失敗するまちがいがあり、9年ほど気づかれませんでした。書いた人が、2006年に自分で発表しています。まちがえても、あなただけではありません。</p>
<p><b>やってみる:</b> 紙の辞書か厚い本で「250ページ」を開いてみてください。真ん中あたりを開き、行きすぎたら戻りましたね。<b>もう、二分探索をしていました。</b></p>
<p class="note">豆知識の元(英語): ${link("research.google/blog/extra-extra-read-all-about-it-nearly-all-binary-searches-and-mergesorts-are-broken/","Google Research の記事")}</p>` };

HELP.nw25 = e => { e.innerHTML = `<p>同じ仕事を、違う方法でした時の回数です。</p>
<p><b>1. 探し方</b></p><table><tr><th></th><th>順番に</th><th>半分ずつ</th></tr><tr><th>1,000個</th><td>最大1,000回</td><td>最大10回</td></tr><tr><th>1万個</th><td>最大1万回</td><td>最大14回</td></tr><tr><th>先に並べる</th><td>いらない</td><td><b>必要</b></td></tr><tr><th>向く時</th><td>少ない、1回だけ、ばらばら</td><td>多い、何度も探す、並んでいる</td></tr></table>
<p><b>2. 並べ方</b></p><table><tr><th></th><th>となりを比べ続ける</th><th>分けて合わせる</th></tr><tr><th>名前</th><td>バブルソート</td><td>マージソート</td></tr><tr><th>16個</th><td>120回</td><td>47回</td></tr><tr><th>100個</th><td>4,950回</td><td>535回</td></tr><tr><th>1,000個</th><td>499,500回</td><td>8,712回</td></tr><tr><th>10倍にすると</th><td>約100倍</td><td>約16倍</td></tr></table><p class="note">比べた回数。ばらばらの列を用意して実際に数えました。右の数は、並び方によって少し変わります。</p>
<p>16個では、差は少しです。<b>差は、データが増えるほど開きます。</b>小さい見本だけで「速い」と決めないのは、このためです。</p>
<p><b>3. 並べてから探すのは、得か損か</b></p><table><tr><th>1万個から</th><th>そのまま順番に</th><th>並べて半分ずつ</th></tr><tr><th>1回探す</th><td><b>得</b>。すぐ始められる</td><td>損。並べる手間のほうが大きい</td></tr><tr><th>1,000回探す</th><td>損。最大1,000万回</td><td><b>得</b>。並べるのは1回だけ</td></tr></table>
<p><b>4. 半分ずつが、だまって失敗する時</b></p><table><tr><th>列</th><th>5を探すと</th></tr><tr><td><code>[1, 2, 3, 4, 5]</code></td><td>3 → 4 → 5 で見つかる</td></tr><tr><td><code>[5, 1, 4, 2, 3]</code></td><td>4 → 2 → 3 で終わり。<b>先頭にあるのに「ない」</b></td></tr></table><p>エラーは出ません。だから、並んでいるかを自分で確かめます。</p>
<p><b>5. 文字と数の並び方</b></p><table><tr><th></th><th>文字</th><th>数</th></tr><tr><th>並べる前</th><td>"10" "9" "2"</td><td>10 9 2</td></tr><tr><th>並べた後</th><td>"10" "2" "9"</td><td>2 9 10</td></tr></table>
<p><b>選ぶコツ:</b> 「何個ある？」「何回探す？」「並んでいる？」の3つを聞けば、方法は決まります。</p>` };

HELP.nw26 = e => { const N = [10,100,1000,10000,100000,1000000];
  const T = n => { const s = n/100; return s < 60 ? `${s}秒` : s < 3600 ? `${Math.floor(s/60)}分${Math.round(s%60)}秒` : `${Math.floor(s/3600)}時間${Math.floor(s%3600/60)}分` };
  e.innerHTML = `<p>先に結果を見ましょう。箱を1つ開けるのに0.01秒かかるとします。つまみを右へ動かしてください。</p><label for="zr">箱の数</label><input type="range" id="zr" min="0" max="5" value="2"><div id="zres" role="status"></div><p>1万個までは、がまんできるかもしれません。100万個になると、<b>片方は帰れなくなります</b>。これが、方法を選べるとうれしい理由です。</p>
<p><b>逆にたどると、進め方はこうです。</b></p><ol><li>データの量を見て、方法を選べる。</li><li>その前に、10倍ずつ増やして、回数の表を作る。</li><li>その前に、2つの方法に「開けた回数」を数えさせる。</li><li>その前に、順番に探すほうだけを書く。たった数行です。</li><li>その前に、トランプで手を動かす。<b>ここが出発点です。</b></li></ol>
<p><b>軽く始めるなら:</b> 今日はトランプを1〜13まで並べ、真ん中の7から探すだけ。どの数字も、必ず4回以内に見つかります。コードは明日で大丈夫です。</p>`;
  const show = () => { const n = N[+$("#zr").value], b = Math.floor(Math.log2(n))+1;
    $("#zr").setAttribute("aria-valuetext", n.toLocaleString()+"個");
    $("#zres").innerHTML = `<p><b>箱は ${n.toLocaleString()}個</b>(最後に見つかる場合)</p><div class="zrow"><span>順番に</span><u style="width:${Math.max(1,n/10000)}%"></u><b>${T(n)}</b></div><div class="zrow g"><span>半分ずつ</span><u style="width:1%"></u><b>${T(b)}</b></div><p class="note">開ける回数は、${n.toLocaleString()}回と${b}回。棒の長さは、100万個の時をいっぱいにしています。</p>` };
  $("#zr").oninput = show; show() };

HELP.nw27 = e => { let goal, tries, lo, hi, last, won;
  const reset = () => { goal = 1+Math.floor(Math.random()*15); tries = 0; lo = 1; hi = 15; last = 0; won = false };
  const draw = foc => { const end = won || tries === 4;
    e.innerHTML = `<div class="manga"><div>${sprite(byId("nw2"))}<p>「15の穴の、どこかに灯りを埋めた」</p></div><div><p>あなたのシャベルは、4回で折れる。穴の数字は、左から小さい順。</p></div></div>
<p><b>ゲーム:</b> 掘る穴を選んでください。モグラが「もっと右」「もっと左」と教えてくれます。</p>
<div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px">${Array.from({length:15},(_,i)=>i+1).map(n=>`<button data-h="${n}" style="padding:8px 0;min-height:44px;${end&&n===goal?"background:var(--gold);color:#1d2433;opacity:1":n<lo||n>hi?"opacity:.25":""}" ${end||n<lo||n>hi?"disabled":""}>${n}</button>`).join("")}</div>
<p role="status">${won?`<b>${tries}回で、${goal}番から灯りが出ました。</b>`:tries===4?`<b>シャベルが折れました。</b>灯りは${goal}番でした。残った穴の真ん中を選ぶと、必ず4回以内に届きます。`:last?`${last}番は空っぽ。「もっと<b>${goal>last?"右":"左"}</b>だよ」 残りの穴は${hi-lo+1}個、あと${4-tries}回。`:"あと4回。最初の1回で、いちばん多く捨てられる穴は？"}</p>
<div class="manga"><div class="${won?"lit":""}"><p>${won?"土の中が、昼のように明るくなった。":"土の中は、まだ暗い。"}</p></div><div class="${won?"lit":""}">${sprite(byId("nw2"))}<p>${won?"「半分捨てる勇気が、光に届くんだ」":"「……」"}</p></div></div>
${end?`<p><b>15 → 7 → 3 → 1。</b>真ん中を選ぶたび、残りは半分より少なくなります。</p><div class="row"><button class="primary" id="zre">別の穴でもう一度</button></div>`:""}`;
    e.querySelectorAll("[data-h]").forEach(b => b.onclick = () => { const n = +b.dataset.h; tries++; last = n; if (n === goal) won = true; else if (n < goal) lo = n+1; else hi = n-1;
      draw(won || tries === 4 ? "#zre" : `[data-h="${n < goal ? lo : hi}"]`) });
    if (end) $("#zre").onclick = () => { reset(); draw('[data-h="1"]') }; if (foc) $(foc).focus() };
  reset(); draw() };

/* ========== nw3 イレモノガニ: 配列・辞書・スタック ========== */
HELP.nw31 = e => { e.innerHTML = `<p>入れ物が何種類もあるのは、<b>取り出し方によって、速い形が違う</b>からです。</p>
<table><tr><th>入れ物</th><th>取り出す時の聞き方</th></tr><tr><th>配列</th><td>「<b>何番目</b>の物をください」</td></tr><tr><th>辞書</th><td>「<b>この名前</b>の物をください」</td></tr><tr><th>スタック</th><td>「<b>最後に入れた</b>物をください」</td></tr></table>
<p><b>配列: 番号から、場所を計算する</b></p><p>同じ大きさのロッカーが、すき間なく並んでいます。0番の場所がわかれば、500番は「0番から500個分先」と計算できます。途中を見ないので、何番でも同じ速さです。番号が0から始まるのは、<b>先頭から何個分ずれるか</b>を表すからです。</p><p>弱点は、途中に割りこむ時です。すき間を空けるため、後ろの物を全部1つずつずらします。</p>
<p><b>辞書: 名前から、場所を計算する</b></p><p>名前を、決まった計算(<b>ハッシュ</b>)で数に変え、その数で置き場所を決めます。取り出す時も同じ計算をするので、端から探さずに、その場所へ行けます。</p><p>違う名前が、たまたま同じ場所になることもあります。その時は別の空いた場所を使い、取り出す時に名前が同じかを確かめます。</p>
<p><b>スタック: わざと、上だけをさわる</b></p><p>積み重ねた皿と同じです。上に置き、上から取る。できることを減らす代わりに、「1つ前に戻る」が必ず正しい順番になります。<b>最後に入れた物が、最初に出る</b>ので、英語の頭文字で LIFO と呼びます。</p><p>Pythonでは、専用の道具はいりません。配列(<code>list</code>)の後ろだけを使えば、スタックになります。</p>
<p><b>見えない所でも使われています。</b>関数が関数を呼ぶ時、「終わったら、ここへ戻る」という印はスタックに積まれます。だから、最後に呼んだ関数から順に終わっていきます。</p>
<p class="note">元の説明(英語): ${link("docs.python.org/3/faq/design.html","Python公式「リストと辞書は、どう作られているか」")}</p>` };

HELP.nw32 = e => { e.innerHTML = `<p>3つの入れ物を、Pythonで1回ずつ動かします。</p>
<p><b>1. 配列(list): 買い物リスト</b></p>${code(`kago = ["りんご", "みかん"]
kago.append("ぶどう")
print(kago[0])    # りんご
print(kago[-1])   # ぶどう
print(len(kago))  # 3`)}
<p><code>append</code> は後ろに足す、<code>[-1]</code> は一番後ろ、という意味です。</p><p><b>2. 辞書(dict): 電話帳</b></p>${code(`tel = {"はる": "111"}
tel["そら"] = "222"
print(tel["はる"])    # 111
print("うみ" in tel)  # False
print(tel.get("うみ")) # None`)}
<p><b>3. スタック: 「元に戻す」</b></p>${code(`text = ""
undo = []

undo.append(text)  # 前を積む
text = "雨"
undo.append(text)
text = "雨の夜"

text = undo.pop()  # 1つ戻す
print(text)        # 雨`,[3,5,8])}
<p><b>4. 得意と苦手</b></p><table><tr><th>すること</th><th>かかる手間</th></tr><tr><td>配列の <code>a[i]</code></td><td>何個あっても、ほぼ同じ</td></tr><tr><td>配列の後ろに足す、後ろから取る</td><td>ほぼ同じ</td></tr><tr><td>配列の先頭に入れる <code>insert(0, x)</code></td><td>個数に合わせて増える</td></tr><tr><td>配列の中を探す <code>x in a</code></td><td>個数に合わせて増える</td></tr><tr><td>辞書の <code>d[k]</code> と <code>k in d</code></td><td>ふつうは、何個あってもほぼ同じ</td></tr></table>
<p>試しに、20万個の一番後ろにある物を100回探すと、配列は約0.1秒、辞書は約0.00002秒でした。時間はパソコンで変わりますが、大きな差は同じです。</p>
<p><b>5. うまくいかない時</b></p><ul><li><b>IndexError: list index out of range</b> 3個の配列の番号は、0、1、2です。3番はありません。</li><li><b>KeyError: 'うみ'</b> その名前がありません。ないかもしれない時は <code>get</code> を使います。</li><li><b>IndexError: pop from empty list</b> 空のスタックから取ろうとしました。<code>if undo:</code> で、中身がある時だけ取ります。</li><li><b>TypeError(unhashable type: 'list')</b> 配列は、辞書の名前(キー)に使えません。中身が後から変わると、場所の計算が合わなくなるからです。</li><li><b>前の値が消えた:</b> 辞書に同じ名前で入れると、上書きされます。</li></ul>
<p><b>さらに奥へ:</b> 順番待ちの列のように<b>先に入れた物から</b>出したい時は、<b>キュー</b>です。<code>list.pop(0)</code> は後ろを全部ずらすので、<code>collections.deque</code> の <code>popleft()</code> を使います。両端とも、個数が増えてもほぼ同じ速さです。また、辞書は Python 3.7 から、入れた順番を覚えると決まりました。</p>
<p class="note">元の説明(英語): ${link("docs.python.org/3/tutorial/datastructures.html","公式チュートリアル データ構造")}、${link("docs.python.org/3/library/collections.html#collections.deque","deque")}</p>` };

HELP.nw33 = e => { e.innerHTML = `<p>果物屋さんには、<b>3つの入れ物</b>があります。</p>
<table><tr><th>お店で</th><th>プログラムでは</th></tr><tr><td><b>仕切りのある、りんごの箱。</b>「左から3つ目をください」</td><td><b>配列</b>: 番号で取り出す</td></tr><tr><td><b>名札つきの引き出し。</b>「ぶどう」の名札を見て、すぐ開ける</td><td><b>辞書</b>: 名前で取り出す</td></tr><tr><td><b>積み上げた、みかんの箱。</b>上の箱からしか取れない</td><td><b>スタック</b>: 最後に置いた物から取り出す</td></tr></table>
<p><b>入れ物をまちがえた日のこと</b></p><ul><li>値段を、仕切りの箱にしまった → 「ぶどうはいくら？」と聞かれるたび、端から全部見ることに。<b>名札つきの引き出し</b>なら一度で済みました。</li><li>お客さんの順番を、名札つきの引き出しにしまった → 「3番目の人は？」に、すぐ答えられません。<b>仕切りの箱</b>の仕事です。</li><li>お客さんを、みかんの箱のように積んだ → 最後に来た人から案内して、みんな怒りました。待つ列には、先に来た人から出す<b>キュー</b>を使います。</li><li>「さっきのを取り消して」と言われた → <b>積み上げた箱</b>の出番です。上の1つが、いちばん新しい注文です。</li></ul>
<p><b>毎日さわっている物の中にも</b></p><table><tr><th>使っている物</th><th>近い入れ物</th></tr><tr><td>曲の再生リスト</td><td>配列</td></tr><tr><td>スマホの連絡先</td><td>辞書</td></tr><tr><td>ブラウザの「戻る」</td><td>スタック</td></tr></table>
<p><b>豆知識:</b> ヤドカリは、入れ物選びの達人です。空いた貝がらの前に<b>大きい順に並び</b>、いちばん大きい子が引っ越すと、空いた貝に次の子が、また次の子が入ることがあります。体に合う入れ物を選ぶ大切さを、よく知っているのです。</p>
<p><b>やってみる:</b> 自分の作りたい物を1つ思い浮かべて、「(　)を、(　)で取り出したい」と言ってみてください。後ろに入るのが<b>番号</b>なら配列、<b>名前</b>なら辞書、<b>新しい順</b>ならスタックです。</p>
<p class="note">豆知識の元(英語): ${link("discovermagazine.com/planet-earth/hermit-crabs-line-up-by-size-to-exchange-shells","Discover の記事")}</p>` };

HELP.nw34 = e => { const n = "";
  const S = [["配列",["りんご","みかん",n,n],[],'a = ["りんご", "みかん"]',"番号つきの場所に、すき間なく並びます。"],
    ["配列",["りんご","みかん","ぶどう",n],[2],'a.append("ぶどう")',"<b>後ろに足す。</b>空いた場所に置くだけ。ほかの物は動きません。"],
    ["配列",["もも","りんご","みかん","ぶどう"],[0,1,2,3],'a.insert(0, "もも")',"<b>先頭に入れる。</b>全員が1つずつ後ろへずれました。1000個あれば、1000個ずれます。"],
    ["辞書",[n,n,"もも 200",n],[2],'d["もも"] = 200',"<b>名前から場所を計算する。</b>見本の計算は「文字数を4で割った余り」。ももは2文字なので2番です。"],
    ["辞書",[n,n,"もも 200","りんご 120"],[3],'d["りんご"] = 120',"りんごは3文字なので3番。入れた順番とは関係のない場所です。"],
    ["辞書",["ぶどう 300",n,"もも 200","りんご 120"],[0],'d["ぶどう"] = 300',"<b>ぶつかった！</b> ぶどうも3文字で3番ですが、もう使われています。次の空きを探し、一周して0番に入れました。"],
    ["辞書",["ぶどう 300",n,"もも 200","りんご 120"],[2],'d["もも"]  # 200',"<b>取り出す。</b>同じ計算で2番とわかり、名札も同じ。端から探さず、1回で着きました。"],
    ["スタック",["雨",n,n,n],[0],'s.append("雨")',"<b>積む。</b>文章を変えるたび、その時の文を上に置いていきます。いちばん下は0番です。"],
    ["スタック",["雨","雨の","雨の夜",n],[2],'s.append("雨の")\ns.append("雨の夜")',"2回積みました。いちばん上は、最後に入れた「雨の夜」です。"],
    ["スタック",["雨","雨の",n,n],[1],'s.pop()  # 雨の夜',"<b>上から取る。</b>出てきたのは「雨の夜」。最後に入れた物が、最初に出ました。だから、1つ前に戻れるのです。"]];
  steps(e, S.length, i => { const s = S[i], st = s[0]==="スタック", o = st ? [3,2,1,0] : [0,1,2,3];
    return `<p><b>${s[0]}</b>(${i+1} / ${S.length})</p><div style="display:grid;gap:4px;grid-template-columns:repeat(${st?1:2},minmax(0,1fr))">${o.map(k=>`<div style="border:2px solid var(--line);border-radius:8px;padding:6px 10px;min-height:44px;${s[2].includes(k)?"background:var(--gold);color:#1d2433":""}"><small>${k}番</small> <b>${s[1][k]||"—"}</b></div>`).join("")}</div>${code(s[3])}<p aria-live="polite">${s[4]}</p>${s[0]==="辞書"?'<p class="note">本物の計算はもっと複雑で、場所が足りなくなる前に広げます。ここでは、わかりやすい計算に変えています。</p>':""}` }) };

HELP.nw35 = e => { e.innerHTML = `<p>同じことを頼んだ時の、3つの答え方です。</p>
<table><tr><th>頼みごと</th><th>配列</th><th>辞書</th></tr><tr><th>3番目は？</th><td>◎ すぐ</td><td>△ 苦手</td></tr><tr><th>「ぶどう」の値段は？</th><td>△ 端から探す</td><td>◎ すぐ</td></tr><tr><th>同じ物を2つ</th><td>◎ 入る</td><td>× 同じ名前は1つだけ</td></tr><tr><th>並べ替える</th><td>◎ 得意</td><td>△ 目的が違う</td></tr></table>
<table><tr><th>頼みごと</th><th>スタック</th></tr><tr><th>最後に入れた物は？</th><td>◎ すぐ。これが専門</td></tr><tr><th>1つ前に戻して</th><td>◎ 上から1つ取るだけ</td></tr><tr><th>途中の物をください</th><td>× 上からしか取らない約束</td></tr></table>
<p><b>コードで見る差</b></p><p>ぶどうの値段を、配列で探すと:</p>${code(`items = [["りんご", 120],
         ["ぶどう", 300]]
for name, yen in items:
    if name == "ぶどう":
        print(yen)   # 300`)}<p>辞書なら:</p>${code(`price = {"りんご": 120,
         "ぶどう": 300}
print(price["ぶどう"])  # 300`)}
<p>「どこにあるか」を探す行が、まるごと消えました。<b>入れ物が合うと、コードは短くなります。</b></p>
<p><b>そっくりで、逆の2つ</b></p><table><tr><th></th><th>スタック</th><th>キュー</th></tr><tr><th>A、B、Cと入れると</th><td>C、B、Aで出る</td><td>A、B、Cで出る</td></tr><tr><th>形</th><td>積んだ皿</td><td>レジの列</td></tr><tr><th>使う所</th><td>元に戻す</td><td>順番待ち、印刷待ち</td></tr></table>
<p><b>違う入れ物に替えると、困ること</b></p><table><tr><th>替え方</th><th>困ること</th></tr><tr><td>電話帳を、配列に</td><td>人が増えるほど、探すのが遅くなる</td></tr><tr><td>買い物リストを、辞書に</td><td>「牛乳」を2回書くと、1つに上書きされる</td></tr><tr><td>「元に戻す」を、キューに</td><td>さっきの変更ではなく、いちばん古い変更に戻る</td></tr></table>
<p><b>選ぶコツ:</b> 入れる時ではなく、<b>取り出す時の言葉</b>で決めます。「何番目」「だれの」「さっきの」。この3つです。</p>` };

HELP.nw36 = e => { const P = {"りんご":120,"みかん":80,"ぶどう":300}; let list = ["りんご"], undo = [[]], cut = false;
  const draw = foc => { const full = list.length > 5;
    e.innerHTML = `<p>完成品はこれです。果物を足したり、元に戻したりしてみてください。小さなかごの中で、3つの入れ物が全部働いています。</p>
<div class="app ${cut?"cut":""}"><div class="part"><b>かご</b><span>${list.join("、")||"空っぽ"}</span><small>配列: 入れた順に並べ、同じ物も2つ入る<br><code>${esc(JSON.stringify(list))}</code></small></div><div class="part"><b>合計</b><span>${list.reduce((a,x)=>a+P[x],0)}円</span><small>辞書: 名前から値段を引く<br><code>${esc(JSON.stringify(P))}</code></small></div><div class="part"><button id="zre" ${undo.length?"":"disabled"}>元に戻す(${undo.length})</button><small>スタック: 変える前のかごを積む。上が最新<br>${undo.slice().reverse().map(u=>`<code>${esc(JSON.stringify(u))}</code>`).join("<br>")||"空っぽ"}</small></div></div>
<div class="row">${Object.keys(P).map(x=>`<button data-f="${x}" ${full?"disabled":""}>${x}を足す</button>`).join("")}</div><div class="row"><button class="primary" id="zcut" aria-pressed="${cut}">どの入れ物が働いているか見せる</button></div><p class="note" role="status">今は${list.length}個です。${full?"見本なので、ここまでにします。":""}</p>
<p><b>逆にたどると、作る順番はこうです。</b></p><ol><li>「元に戻す」をつける。変える前のかごを、スタックに積む。</li><li>その前に、合計を出す。値段を辞書にしまう。</li><li>その前に、かごに足して、中身を画面に出す。<b>配列が1つあれば動きます。</b></li></ol><p>3番だけでも、もう動く道具です。1つ足すたびに、入れ物を1つ覚えられます。</p>
<p><b>軽く始めるなら:</b> 今日は、この3行だけ。</p>${code('kago = ["りんご"]\nkago.append("ぶどう")\nprint(kago)')}`;
    e.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { undo.push(list); list = [...list, b.dataset.f]; draw(list.length > 5 ? "#zre" : `[data-f="${b.dataset.f}"]`) });
    $("#zre").onclick = () => { list = undo.pop(); draw(undo.length ? "#zre" : '[data-f="りんご"]') }; $("#zcut").onclick = () => { cut = !cut; draw("#zcut") }; if (foc) $(foc).focus() };
  draw() };

HELP.nw37 = e => quiz(e, byId("nw3"), [
  ["<p>1つ目の思い出: <b>友だちの名前から、誕生日を知りたい。</b>どの入れ物にしまう？</p>",["配列","辞書","スタック"],1,"名前で取り出すなら<b>辞書</b>。名札つきの引き出しです。","取り出す時の言葉は「だれの？」です。名札がある入れ物は？"],
  ["<p>2つ目の思い出: <b>描いた絵を、1つ前の姿に戻したい。</b></p>",["スタック","辞書","配列の先頭"],0,"最後に積んだ物が最初に出る、<b>スタック</b>。「さっきの」に強い入れ物です。","欲しいのは、いちばん新しい1枚です。上から取る入れ物は？"],
  ["<p>3つ目の思い出: <b>旅で歩いた町を、順番どおりに並べたい。同じ町を2回通った。</b></p>",["辞書","配列"],1,"番号の順に並び、同じ物も2つ入る<b>配列</b>が合います。","名札が同じ物は、辞書には1つしか残せません。2回目の町は、どうなりますか？"]],
  ["「しまう場所をまちがえると、もう会えないんだ」","波打ちぎわに、空っぽの箱が3つ。雨が、思い出を流しそうになっている。"],
  ["箱のふたが閉じ、すき間から光がもれた。","「これで、いつでも取り出せるね」","<b>何番目なら配列。だれのなら辞書。さっきのならスタック。</b>取り出す言葉が、しまう場所を教えてくれます。"]);
}
