/* UI/UX: 教え方の中身。書き方は設計図を参照 */
{
const {HELP, $, byId, sprite} = window.RQZ;

/* ---------- この分野で使い回す小さな部品 ---------- */
/* 1手ずつ進める。view(i) が i 手目の見た目を返す。n は手の数 */
const steps = (e, n, view) => { let i = 0;
  const draw = foc => { e.innerHTML = view(i) + `<div class="row"><button id="zb">戻る</button><button class="primary" id="zn">${i===n-1?"最初から":"1手進める"}</button></div>`;
    $("#zb").disabled = !i; $("#zb").onclick = () => { i--; draw(i ? "#zb" : "#zn") }; $("#zn").onclick = () => { i = (i+1)%n; draw("#zn") }; if (foc) $(foc).focus() };
  draw() };
/* 白い見本画面。中の色は夜の色に左右されないよう、ここで決める */
const scr = (body, more="") => `<div class="mk" style="padding:12px;font-size:13px;${more}">${body}</div>`;
const fake = (t, c="#3b5bdb") => `<i style="background:${c};color:#fff;border-radius:8px;text-align:center;padding:6px;margin-top:8px;font-weight:700">${t}</i>`;
const line = (t, more="") => `<i style="${more}">${t}</i>`;

/* ========== ui1 ズレモン: 余白・整列・色・文字 ========== */
HELP.ui11 = e => {
  const dots = g => `<div style="display:flex;justify-content:center;gap:${g}px" aria-hidden="true">${[0,1,2].map(()=>`<span style="display:flex;gap:6px">${"<i style='width:13px;height:13px;flex:none;border-radius:50%;background:var(--accent)'></i>".repeat(2)}</span>`).join("")}</div>`;
  e.innerHTML = `<p>人は画面を、上から1文字ずつ読んでいるわけではありません。まず全体をぱっと見て、<b>「どれが仲間で、どれが大事か」</b>を一瞬で決めています。4つの基礎は、その判断を助ける合図です。</p>
<div class="two"><figure>${dots(6)}<figcaption>6個の丸</figcaption></figure><figure>${dots(20)}<figcaption>2個ずつの組</figcaption></figure></div>
<p>丸の数も色も同じです。変えたのは<b>すき間だけ</b>。それでも、右は3組に見えます。</p>
<table><tr><th>基礎</th><th>原因</th><th>頭の中で起きること</th></tr><tr><th>余白</th><td>近い物は近く、違う物は遠くに置く</td><td>近い物どうしを「仲間だ」と感じる</td></tr><tr><th>整列</th><td>左端をそろえる</td><td>見えない線ができ、次の行の始まりを探さずにすむ</td></tr><tr><th>色</th><td>目立つ色を1か所だけに使う</td><td>周りと違う所へ、先に目が行く</td></tr><tr><th>文字</th><td>大きさと太さに差をつける</td><td>大きい物から順に「大事だ」と受け取る</td></tr></table>
<p><b>見づらい画面で起きていること:</b> 合図がけんかしています。全部が目立つ色なら、どれも目立ちません。全部のすき間が同じなら、仲間がわかりません。だから、読む人が自分で整理することになり、疲れます。</p>
<p><b>理由の言い方:</b> 「<b>何を</b>変えたら、<b>何が</b>伝わるようになったか」で言うと、合格条件の「直した理由」になります。例:「題名の下のすき間を広げたら、題名と本文が別の物だと伝わるようになった」。</p>` };

HELP.ui12 = e => {
  e.innerHTML = `<p>「見やすい」は、かなりの部分を数字で確かめられます。まず、文字と背景の<b>明るさの差(コントラスト比)</b>を測ってみましょう。</p>
<div class="two"><label for="zfg">文字の色<input type="color" id="zfg" value="#ffffff" style="width:100%;height:44px"></label><label for="zbk2">背景の色<input type="color" id="zbk2" value="#ffdd00" style="width:100%;height:44px"></label></div>
<div id="zs" style="border-radius:10px;padding:12px;text-align:center"><b>りんご祭り 10月5日</b></div><p id="zr" role="status"></p>
<p>右の列の「AA」は、Webの国際的な指針 WCAG 2.2 で広く目標にされる段階です。「目安」は、よく使われるだけで、決まりではありません。</p><table><tr><th>調べる所</th><th>数字</th><th>種類</th></tr><tr><td>ふつうの文字の色</td><td>4.5 : 1 以上</td><td>AA</td></tr><tr><td>大きい文字の色</td><td>3 : 1 以上(約24px以上、太字なら約18.5px以上)</td><td>AA</td></tr><tr><td>押す所</td><td>24×24px 以上(間隔が十分なら例外あり)</td><td>AA</td></tr><tr><td>大事なボタン</td><td>44×44px 以上</td><td>さらに上の目標</td></tr><tr><td>すき間</td><td>8、16、24、32px</td><td>目安</td></tr><tr><td>本文</td><td>16px、行の高さは1.5〜1.8倍</td><td>目安</td></tr></table>
<p><b>調べ方:</b> パソコンのブラウザで画面を右クリックし、「検証」を開きます。文字を選ぶと、<code>padding</code>(内側の余白)、<code>margin</code>(外側の余白)、<code>color</code>、<code>font-size</code> の実際の数字が見えます。好きなサイトの数字を写すと、よい練習になります。</p>
<p><b>さらに奥へ:</b> コントラスト比は、2色の明るさにそれぞれ0.05を足して、明るいほうを暗いほうで割った値です。同じ色なら1、白と黒なら21。四捨五入はしないので、4.49は不合格です。ただし、色だけで意味を伝えないこと。赤と緑を見分けにくい人もいるので、「エラー」などの文字も添えます。</p>
<p class="note">元の説明: <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" target="_blank" rel="noopener">W3C コントラスト</a>、<a href="https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html" target="_blank" rel="noopener">W3C 押す所の大きさ</a>(どちらも英語)</p>`;
  const lum = h => { const f = i => { const v = parseInt(h.slice(i,i+2),16)/255; return v <= .04045 ? v/12.92 : ((v+.055)/1.055)**2.4 }; return .2126*f(1)+.7152*f(3)+.0722*f(5) };
  const draw = () => { const a = $("#zfg").value, b = $("#zbk2").value, x = lum(a), y = lum(b), r = (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
    $("#zs").style.color = a; $("#zs").style.background = b;
    $("#zr").innerHTML = `<b>${(Math.floor(r*100)/100).toFixed(2)} : 1</b> ${r>=4.5?"ふつうの文字でも合格です。":r>=3?"大きい文字だけ合格です。ふつうの文字には、もう少し差が必要です。":"読みにくい組み合わせです。どちらかを、もっと暗くしてみましょう。"}` };
  $("#zfg").oninput = $("#zbk2").oninput = draw; draw() };

HELP.ui13 = e => { e.innerHTML = `<p>画面づくりは、<b>お弁当を詰める</b>のとそっくりです。中身が同じでも、詰め方でおいしそうかが決まります。</p>
<table><tr><th>お弁当</th><th>画面</th></tr><tr><td>ごはんとおかずの間に仕切りを入れる</td><td><b>余白</b>: 違う話の間を空けて、混ざらないようにする</td></tr><tr><td>卵焼きの向きをそろえて並べる</td><td><b>整列</b>: 左端をそろえて、目で追いやすくする</td></tr><tr><td>茶色いおかずの中に、赤いミニトマトを1つ</td><td><b>色</b>: 目立つ色は、いちばん押してほしい所だけに使う</td></tr><tr><td>主役のからあげは大きく、漬物は小さく</td><td><b>文字</b>: 大事な物ほど大きくする</td></tr></table>
<p><b>失敗したお弁当で考える</b></p><ul><li>ふたが閉まらないほど詰めた → 余白がなく、どこから読むか迷う画面。</li><li>通学中に片側へ寄った → 左端がずれた画面。</li><li>ミニトマトを20個入れた → 全部が赤いボタンの画面。主役が消えます。</li><li>おかずが全部ひと口サイズで同じ形 → 題名も本文も同じ大きさの画面。</li></ul>
<p><b>豆知識:</b> 果物屋さんの、みかんの赤い網。あれは、みかんのだいだい色をより濃く見せます。隣の色で、色の見え方が変わるからです。画面でも、同じ青が白の上と灰色の上では違って見えます。色は1つだけで選ばず、<b>置く場所の上で</b>選びましょう。</p>
<p><b>やってみる:</b> 直したい画面をお弁当だと思って、「ミニトマトはどれ？」と聞いてみてください。2つ以上あったら、1つに減らします。</p>` };

HELP.ui14 = e => {
  const T = [["","見づらいお知らせです。「1手進める」で、CSSの数字が1か所ずつ変わります。言葉は最後まで変えません。"],
    ["padding: 16px;  gap: 8px;","<b>余白。</b>ふちと行の間に空きを作りました。まだ散らかっていますが、息ができるようになりました。"],
    ["text-align: left;","<b>整列。</b>文字の左端をそろえました(ボタンの中だけは中央です)。目が、まっすぐ下へ進めます。"],
    ["background: #3b5bdb;","<b>色。</b>文字を黒っぽい1色にして、青は「申し込む」だけにしました。押す所が1つに決まりました。"],
    ["font-size: 20px;","<b>文字。</b>題名だけを大きく太くしました。これで、題名、内容、押す所の順に目が動きます。"]];
  steps(e, T.length, i => { const al = ["center","left","right","center"], co = ["#d22","#08745a","#a0522d","#7a1fa2"], tx = ["りんご祭り","10月5日 10時から","場所は中央公園です","申し込む"];
    const rows = tx.map((t,k) => { const btn = k===3, st = [`text-align:${i>=2?(btn?"center":"left"):al[k]}`, `color:${i>=3?(btn?"#fff":"#222"):co[k]}`, k===1&&i<2?"padding-left:26px":"", btn?`background:${i>=3?"#3b5bdb":"#ffe14d"};padding:${i>=1?6:0}px;border-radius:${i>=1?8:0}px`:"", i>=4&&k===0?"font-size:20px;font-weight:700":""]; return line(t, st.filter(Boolean).join(";")) }).join("");
    return `<div class="mk" style="font-size:14px;padding:${i>=1?16:2}px;display:grid;gap:${i>=1?8:0}px">${rows}</div><pre class="zcode">${T.slice(1).map((s,k)=>`<span class="${k+1===i?"on":""}" style="${k+1>i?"opacity:.35":""}">${s[0]}</span>`).join("")}</pre><p aria-live="polite">${T[i][1]}</p>` }) };

HELP.ui16 = e => { let on = false;
  const g = "outline:2px dashed #d6336c;outline-offset:-1px;";
  const draw = foc => { const s = on ? g : "", tag = t => on ? `<i style="color:#b0215a;font-size:12px;font-weight:700">${t}</i>` : "";
    e.innerHTML = `<p>完成品はこれです。3秒だけ見て、「何の画面で、どこを押すか」を言ってみてください。</p>
<div class="mk" style="padding:18px;font-size:14px;${on?"background:linear-gradient(90deg,#ffe3ee 18px,#fff 18px)":""}">${tag("文字: ここだけ大きく太く")}<i style="font-size:21px;font-weight:700;line-height:1.3;${s}">雨の日の図書室</i>${tag("余白: 題名の近くに説明を置く")}<i style="margin-top:4px;color:#555;${s}">今日は夜7時まで開いています</i>${tag("余白: 話が変わるので広く空ける")}<i style="margin-top:20px;${s}">空いている席 12</i><i style="margin-top:4px;${s}">借りている本 2冊</i>${tag("色: 青はこの1か所だけ")}<i style="margin-top:20px;background:#3b5bdb;color:#fff;border-radius:8px;text-align:center;padding:10px;font-weight:700">席を予約する</i></div>
<div class="row"><button id="zcut" aria-pressed="${on}">裏の決まりを見せる</button></div>${on?`<p>左のうすい帯が<b>整列</b>の線です。文字は全部、この線から始まっています。</p>`:""}
<p><b>逆にたどると、作る順番はこうです。</b></p><ol><li>画面でしてほしいことを1つ決める。ここでは「席を予約する」。</li><li>言葉だけを、大事な順に上から並べる。</li><li>仲間どうしを近づけ、話が変わる所を広く空ける。</li><li>左端をそろえる。</li><li>題名を大きくし、最後に、押す所だけ色をつける。</li></ol>
<p><b>軽く始めるなら:</b> 全部直さなくて大丈夫です。今の画面から<b>色を1つ減らす</b>。今日はそれだけでも前に進みます。</p>`;
    $("#zcut").onclick = () => { on = !on; draw("#zcut") }; if (foc) $(foc).focus() };
  draw() };

HELP.ui17 = e => { const m = byId("ui1"), W = ["りんご祭り","10月5日","中央公園","申し込む"], first = [22,6,34,14]; let off = [...first];
  const draw = foc => { const left = off.filter(Boolean).length, win = !left;
    e.innerHTML = `<div class="manga"><div>${sprite(m)}<p>「ぼくの手紙、だれも最後まで読んでくれない……」</p></div><div><p>よく見ると、行の始まりがバラバラ。読む人は、毎回「次はどこ？」と探していた。</p></div></div>
<p><b>ゲーム:</b> ずれた積み木を押して、左端をそろえてください。${win?"":`残り${left}個。`}</p>
<div class="app">${W.map((w,i)=>`<button data-z="${i}" style="margin-left:${off[i]}%;width:60%;text-align:left;transition:margin .25s">${w}</button>`).join("")}</div>
<div class="manga"><div class="${win?"lit":""}"><p>${win?"すっと1本、見えない線が通った。これが<b>整列</b>。":"……まだ、線が見えない。"}</p></div><div class="${win?"lit":""}">${sprite(m)}<p>${win?"「読めた、って言ってもらえた！」":"「……」"}</p></div></div>
${win?`<p>中の言葉は、1文字も変えていません。<b>場所をそろえただけ</b>で、手紙は読まれるようになります。</p><div class="row"><button id="zre">もう一度ずらす</button></div>`:""}`;
    e.querySelectorAll("[data-z]").forEach(b => b.onclick = () => { off[+b.dataset.z] = 0; draw(off.some(Boolean) ? `[data-z="${b.dataset.z}"]` : "#zre") });
    if (win) $("#zre").onclick = () => { off = [...first]; draw('[data-z="0"]') }; if (foc) $(foc).focus() };
  draw() };

/* ========== ui2 マヨイネコ: 使う人の目的と画面の流れ ========== */
HELP.ui21 = e => { e.innerHTML = `<p>人は、アプリを使いたくて開くのではありません。<b>その先にある用事</b>を終わらせたくて開きます。天気アプリを開く人の目的は、「天気を見ること」よりも「傘を持つか決めること」です。</p>
<p><b>なぜ迷うのか</b></p><ol><li><b>原因:</b> 作る人が「入れたい機能」から考え、機能の数だけボタンを並べる。</li><li><b>途中:</b> 使う人は、自分の用事がどのボタンに当たるのかを、頭の中で訳すことになる。</li><li><b>結果:</b> 訳せない時に手が止まり、閉じてしまう。</li></ol>
<p><b>どの画面にも必要な、3つの答え</b></p><table><tr><th>心の中の質問</th><th>答える部品</th></tr><tr><td>ここはどこ？</td><td>画面の題名</td></tr><tr><td>何ができる？</td><td>目立つボタン。「OK」ではなく「傘を借りる」と、することを書く</td></tr><tr><td>終わった？ 戻れる？</td><td>「借りました」の表示と、戻るボタン</td></tr></table>
<p><b>なぜ目的から逆算するのか:</b> ゴールを先に決めると、「そこへ行くのに要らない物」がわかるからです。最初の画面から作ると、何でも要る気がして増えていきます。</p>
<p><b>3画面は魔法の数字ではありません。</b>選ぶ、確かめる、終わる。この形に絞る練習として、ちょうどよい大きさです。画面の数が少なくても、1画面に詰めこみすぎれば迷います。</p>` };

HELP.ui22 = e => { e.innerHTML = `<p>例として「家の残り物で夕飯を決めるアプリ」を、紙に描けるところまで具体的にします。</p>
<p><b>1. 目的の文を作る。</b>空欄を埋めるだけです。</p><pre class="zcode"><span>[だれ]が、</span><span>[どんな時]に、</span><span>[何]をしたい。</span><span>なぜなら[理由]だから。</span></pre>
<p>「<b>帰りが遅い人</b>が、<b>冷蔵庫の前</b>で、<b>今ある物だけで作れる料理を決め</b>たい。なぜなら<b>買い物に行く元気がない</b>から。」</p><p>「便利に使いたい」は目的になりません。<b>終わったかどうかを、はい・いいえで言える文</b>にします。</p>
<p><b>2. 3画面に分ける。</b></p><table><tr><th>画面</th><th>見える物</th><th>押す所</th></tr><tr><th>1 選ぶ</th><td>よくある食材の一覧</td><td>「この材料で探す」</td></tr><tr><th>2 比べる</th><td>料理3つと、かかる時間</td><td>料理の名前</td></tr><tr><th>3 終わる</th><td>作り方</td><td>「作った」</td></tr></table>
<p><b>3. うまくいかない道も描く。</b>ここが抜けると、本番で人が迷います。</p><ul><li><b>空っぽ:</b> 何も選ばずに押した →「食材を1つ選んでください」</li><li><b>見つからない:</b> 料理が0件 →「卵を足すと5件あります」と次の手を出す</li><li><b>待つ:</b> 1秒を超えそうなら、動いていることを見せる</li><li><b>戻る:</b> 1へ戻った時、選んだ食材が残っている</li></ul>
<p><b>4. 確かめる。</b>紙を見せて「夕飯を決めたい時、次にどこを押す？」とだけ聞きます。指が止まったら、その画面のボタンの言葉を直します。</p>
<p><b>さらに奥へ:</b> 画面を四角、押す所を矢印で描いた図を「画面遷移図」と呼びます。矢印の横に押すボタンの名前を書くと、行き止まりの画面と、どこからも行けない画面が見つかります。</p>` };

HELP.ui23 = e => { e.innerHTML = `<p>アプリは、<b>初めて降りた駅</b>と同じです。乗りかえたい人は、駅の歴史を知りたいのではなく、次の電車に乗りたいだけです。</p>
<table><tr><th>駅</th><th>アプリ</th></tr><tr><td>「海の見える町へ行きたい」</td><td><b>目的</b>: 使う人が本当に終わらせたい用事</td></tr><tr><td>ホームに書いてある駅の名前</td><td><b>画面の題名</b>: 今どこにいるか</td></tr><tr><td>「海の町方面 3番線」の案内板</td><td><b>ボタンの言葉</b>: 押すとどこへ行くか</td></tr><tr><td>改札から乗り場までの道</td><td><b>画面の流れ</b>: 目的までの順番</td></tr><tr><td>「次は、海の町です」の放送</td><td><b>完了の表示</b>: ちゃんと進んだとわかる</td></tr></table>
<p><b>迷う駅を思い出す</b></p><ul><li>案内板に「A方面」とだけある → 「次へ」「OK」だけのボタン。どこへ行くのか不明です。</li><li>案内板が50枚ある → 最初の画面にボタンが50個。探すだけで疲れます。</li><li>乗りかえの途中で案内が消える → 途中の画面に題名がない。急に不安になります。</li><li>行き止まりの通路 → 戻るボタンのない画面。</li></ul>
<p><b>マヨイネコの場合:</b> マヨイネコの目的は「ごはん」。なのに駅員さんは、時刻表、記念切手、駅の歴史を順番に見せてきます。正解は「ごはん屋さんは、右へ1分」の1枚です。</p>
<p><b>やってみる:</b> よく使うアプリを1つ開き、駅員さんになって放送してみてください。「ここは〇〇です。〇〇したい方は、〇〇を押してください」。言えない画面が、迷う画面です。</p>` };

HELP.ui24 = e => {
  const T = ["マヨイネコは雨の中です。先に決めるのは、最初の画面ではなく<b>目的</b>です。「1手進める」で、後ろから作ります。",
    "<b>ゴールから描きます。</b>「傘を借りられた」とわかる画面が3枚目です。目的の文が、そのまま画面の言葉になります。",
    "<b>1つ前を考えます。</b>借りるには、「どの傘か」が決まっている必要があります。だから2枚目は、傘を選ぶ画面です。",
    "<b>さらに1つ前。</b>傘を選ぶには、「どこで借りるか」が必要です。だから1枚目は、近くの場所を選ぶ画面です。",
    "<b>要らない物を捨てます。</b>傘の歴史、友だち招待、着せかえ。どの矢印にも必要ないので、最初の版には入れません。",
    "<b>前から歩いて確かめます。</b>駅前を押す、赤い傘を押す、借りられた。ボタンの言葉だけでゴールに着けば、流れは完成です。"];
  const P = [["1 場所を選ぶ","どこで借りる？","駅前(3本)"],["2 傘を選ぶ","どの傘にする？","赤い傘"],["3 借りた","借りられました","地図を見る"]];
  steps(e, T.length, i => { const seen = k => i >= 3-k;
    return `<p><b>目的:</b> 雨にぬれずに帰りたいから、近くで傘を借りたい。</p><div class="zbox" style="flex-wrap:nowrap;gap:6px">${P.map((p,k)=>`<div style="flex:1 1 0;padding:6px;border-style:${seen(k)?"solid":"dashed"};border-color:${i===3-k||i===5?"var(--gold)":seen(k)?"var(--accent)":"var(--line)"}">${seen(k)?`${p[0]}<br><strong>${p[1]}</strong><br><span style="display:block;margin-top:6px;background:var(--accent);color:var(--accent-fg);border-radius:6px;padding:4px 2px">${p[2]}</span>`:`<b>？</b>まだ空白`}</div>`).join("")}</div>
${i>=4?`<p class="note">捨てた物: <s>傘の歴史</s> <s>友だち招待</s> <s>着せかえ</s></p>`:""}<p aria-live="polite">${T[i]}</p>` }) };

HELP.ui25 = e => { e.innerHTML = `<p>どちらも「図書室の本を借りるアプリ」の最初の画面です。目的は<b>「読みたい本があるか、今すぐ知りたい」</b>。どちらが先に終わりそうでしょう？</p>
<div class="two"><figure><figcaption>機能から作った</figcaption>${scr(line("メニュー","font-weight:700")+["資料管理","検索","利用者設定","統計","お知らせ","その他"].map(t=>`<i style="border:1px solid #999;padding:3px 6px;margin-top:4px">${t}</i>`).join(""))}</figure><figure><figcaption>目的から作った</figcaption>${scr(line("読みたい本を探す","font-weight:700;font-size:15px;line-height:1.4")+`<i style="border:1px solid #777;border-radius:6px;padding:6px;margin-top:8px;color:#5b6472">本の名前</i>`+fake("あるか調べる")+line("借りている本を見る","margin-top:12px;color:#2b4acb;text-decoration:underline"))}</figure></div>
<table><tr><th></th><th>機能から</th><th>目的から</th></tr><tr><th>始まりの質問</th><td>何を入れよう？</td><td>誰が、何を終わらせたい？</td></tr><tr><th>ボタンの言葉</th><td>作る人の言葉(資料管理)</td><td>使う人の言葉(あるか調べる)</td></tr><tr><th>目立つ所</th><td>6個が同じ強さ</td><td>1個だけ強い</td></tr><tr><th>最初の一手</th><td>6個を読み比べる</td><td>本の名前を入れる</td></tr><tr><th>増えた時</th><td>「その他」にたまる</td><td>目的に合わなければ入れない</td></tr></table>
<p><b>左にも出番はあります。</b>毎日使う図書委員には、全部が並ぶ画面のほうが速いこともあります。だから、良い画面かどうかは<b>誰の、どんな目的か</b>を決めないと言えません。</p>
<p><b>見分けるコツ:</b> ボタンの前に「私は」、後ろに「たい」をつけて読みます。「私は、あるか調べたい」は自然です。「私は、資料管理したい」と言う人は、あまりいません。</p>` };

HELP.ui26 = e => { let at = 0, food = "", dish = "", map = false;
  const D = {"卵":["ふわふわ卵丼","卵のスープ"],"キャベツ":["キャベツ焼き","キャベツのスープ"],"豆腐":["豆腐ステーキ","豆腐のみそ汁"]};
  const draw = foc => {
    const page = [() => `<b>冷蔵庫に何がある？</b>${Object.keys(D).map(k=>`<button data-f="${k}">${k}がある</button>`).join("")}`,
      () => `<b>${food}で作れる物</b>${D[food].map(k=>`<button data-d="${k}">${k}にする</button>`).join("")}<button class="link" id="zback">材料を選び直す</button>`,
      () => `<b>今夜は「${dish}」に決まり</b><p>もう、冷蔵庫の前で悩まなくて大丈夫です。</p><button id="zre">最初から</button>`][at]();
    const why = ["画面1の役目: 迷わず答えられることを1つだけ聞く。","画面2の役目: 候補を減らして見せる。戻る道も置く。","画面3の役目: 目的が終わったと、はっきり伝える。"][at];
    e.innerHTML = `<p>完成品はこれです。冷蔵庫の前にいるつもりで、触ってください。</p><div class="app ${map?"cut":""}" id="zapp" tabindex="-1">${page}${map?`<small style="color:var(--bad);font-weight:700">${why}</small>`:""}</div><p class="note" role="status">今は 3画面中の${at+1}画面目</p><div class="row"><button id="zcut" aria-pressed="${map}">画面の役目を見せる</button></div>
<p>目的は<b>「今ある物で、夕飯を決めたい」</b>。文字の入力も登録もなく、2回押すだけで終わります。</p>
<p><b>逆にたどると、作る順番はこうです。</b></p><ol><li>目的を1文で書く。</li><li>最後の画面の言葉を決める。「今夜は〇〇に決まり」。</li><li>そのために必要な質問を、1画面に1つずつ、前へ足す。</li><li>紙に四角を3つ描き、押す言葉を矢印に書く。</li><li>人に見せて「次はどこを押す？」と聞く。</li></ol><p><b>軽く始めるなら:</b> 今日は2番だけ。最後の画面に出す1行を書いてみてください。</p>`;
    e.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { food = b.dataset.f; at = 1; draw("#zapp") });
    e.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { dish = b.dataset.d; at = 2; draw("#zapp") });
    if (at === 1) $("#zback").onclick = () => { at = 0; draw("#zapp") }; if (at === 2) $("#zre").onclick = () => { at = 0; draw("#zapp") };
    $("#zcut").onclick = () => { map = !map; draw("#zcut") }; if (foc) $(foc).focus() };
  draw() };

HELP.ui27 = e => { const m = byId("ui2"); let at = 0, miss = "";
  const Q = [["雨の夜。マヨイネコは、傘を借りたい。",["サービス一覧","傘を借りる"],1,"「サービス」が何のことか、ネコにはわかりませんでした。"],["次の画面。駅前に3本、公園に0本。",["駅前で借りる(3本)","次へ"],0,"「次へ」の先に何があるか、ネコにはわかりませんでした。"],["赤い傘を選んだ。最後の画面には？",["処理が正常に終了しました","赤い傘を借りました"],1,"何が終わったのか、ネコは不安なままです。"]];
  const draw = foc => { const win = at === Q.length, q = Q[at];
    e.innerHTML = `<div class="manga"><div>${sprite(m)}<p>「ぼくの行き先、どっちだっけ……」</p></div><div><p>${win?"3枚の画面を抜けた。":q[0]}</p></div></div>
${win?"":`<p><b>ゲーム:</b> ネコが迷わない言葉を選んでください。(${at+1} / ${Q.length})</p><div class="row">${q[1].map((t,i)=>`<button data-q="${i}">${t}</button>`).join("")}</div>`}<p role="status">${miss}</p>
<div class="manga"><div class="${win?"lit":""}"><p>${win?"赤い傘がひらいた。":`足あとは、まだ${at}歩。`}</p></div><div class="${win?"lit":""}">${sprite(m)}<p>${win?"「帰り道が、わかったにゃ」":"「……にゃあ」"}</p></div></div>
${win?`<p>当たりの言葉は、どれも<b>「何を、どうする」</b>が入っていました。ボタンの言葉は、行き先を書いた道しるべです。</p><div class="row"><button id="zre">もう一度</button></div>`:""}`;
    e.querySelectorAll("[data-q]").forEach(b => b.onclick = () => { const ok = +b.dataset.q === q[2]; miss = ok ? "" : q[3]; if (ok) at++; draw(at === Q.length ? "#zre" : ok ? '[data-q="0"]' : `[data-q="${b.dataset.q}"]`) });
    if (win) $("#zre").onclick = () => { at = 0; miss = ""; draw('[data-q="0"]') }; if (foc) $(foc).focus() };
  draw() };

/* ========== ui3 トゲボタン: 使いにくさの見つけ方 ========== */
HELP.ui31 = e => { e.innerHTML = `<p>使いにくさは、使う人の能力不足ではありません。<b>人の予想と、画面の反応のずれ</b>です。ずれは、2つの場所で起きます。</p>
<table><tr><th>ずれる場所</th><th>心の声</th><th>直し方</th></tr><tr><th>押す前</th><td>「どうすればいいの？」</td><td>押せる物を押せる形にする。することを言葉で書く</td></tr><tr><th>押した後</th><td>「今の、うまくいったの？」</td><td>すぐに反応を返す。結果を言葉で出す</td></tr></table>
<p><b>なぜ、作った本人には見えないのか</b></p><ol><li><b>原因:</b> 作った人は、答えを全部知っている。</li><li><b>途中:</b> わかりにくい所も、知識で無意識に補って通りすぎる。</li><li><b>結果:</b> 「自分は使えるから大丈夫」と思い、とげに気づかない。</li></ol><p>だから、<b>何も知らない他の人の手</b>を見る必要があります。</p>
<p><b>なぜ、口を出してはいけないのか:</b> 「そこを押すんだよ」と教えた瞬間に、とげの場所を示す手がかりが消えるからです。本番では、隣にあなたはいません。</p>
<p><b>なぜ、感想よりも手の動きを見るのか:</b> 人は気をつかって「使いやすいよ」と言います。それに、小さな迷いは本人もすぐ忘れます。止まった手、戻った指、二度押しは、正直です。</p>
<p><b>改善案の作り方:</b> 「止まった所」から直接ボタンの色を変えないこと。間に<b>「何を予想していたか」</b>をはさみます。例: 送信を二度押しした → 押せたかわからず不安だった → 押したらすぐ「送っています」と出す。</p>` };

HELP.ui32 = e => { e.innerHTML = `<p>1人に15分だけ使ってもらう観察を、準備からメモまで具体的に書きます。</p>
<ol><li><b>お願いを1つ決める(前日)。</b>「来週の土曜に、2人で予約してください」のように、用事で頼みます。「予約ボタンを押してください」は、答えを教えているのでだめです。</li><li><b>最初の声かけ(1分)。</b>「試すのは画面で、あなたではありません。迷ったら、それが大発見です。考えていることを、声に出してください」</li><li><b>黙って見る(8分)。</b>止まっても、心の中で10数えるまで待ちます。聞かれたら「いつもなら、どうしますか？」と返します。</li><li><b>最後に聞く(3分)。</b>「さっきここで止まった時、何が起きると思いましたか？」</li><li><b>すぐに書く(3分)。</b>下の表に、見たことと考えたことを分けて書きます。</li></ol>
<table><tr><th>見たこと</th><th>たぶんの理由</th><th>重さ</th></tr><tr><td>日付の欄で12秒止まった</td><td>入れ方の例がない</td><td>3</td></tr><tr><td>送信を2回押した</td><td>押しても何も変わらない</td><td>4</td></tr><tr><td>題名を「少し古い」と言った</td><td>好みの話</td><td>1</td></tr></table><p class="note">表の中身は見本です。</p>
<p><b>重さのつけ方:</b> よく起きるか、乗り越えにくいか、何度も困るか。この3つで決めます。0は問題なし、1は見た目だけ、2は小さい、3は大きい、4は公開前に必ず直す。重い物から1つ直します。</p>
<p><b>何人に頼む？</b> よく知られた目安では、1人で問題の約31%、5人で約85%が見つかります。平均の話なので、必ずそうなるわけではありません。大切なのは、15人に一度に頼むより、<b>少人数で試して、直して、また試す</b>こと。まずは1人で十分に始められます。</p>
<p><b>さらに奥へ、待ち時間の目安:</b> 0.1秒以内なら「すぐ反応した」と感じます。1秒を超えるなら動いている印を、10秒を超えるなら進み具合と、やめる方法を見せます。</p>
<p class="note">元の説明(英語): <a href="https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/" target="_blank" rel="noopener">人数</a>、<a href="https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/" target="_blank" rel="noopener">重さ</a>、<a href="https://www.nngroup.com/articles/response-times-3-important-limits/" target="_blank" rel="noopener">待ち時間</a></p>` };

HELP.ui33 = e => { e.innerHTML = `<p>「引く」ドアを、つい押してしまったことはありませんか。あれは、あなたの失敗ではありません。<b>押したくなる形をした、ドアのとげ</b>です。</p>
<table><tr><th>身の回りのとげ</th><th>画面のとげ</th><th>抜き方</th></tr><tr><td>押したくなる形なのに「引く」ドア</td><td>ボタンに見えないボタン</td><td>押せる物は、押せる形にする</td></tr><tr><td>どれがどの灯りかわからない、並んだスイッチ</td><td>絵だけで言葉のないボタン</td><td>言葉を添える</td></tr><tr><td>押しても光らないエレベーターのボタン</td><td>押しても何も変わらない送信ボタン</td><td>すぐに反応を返す</td></tr><tr><td>「開」のすぐ隣にある「閉」</td><td>「保存」の隣の「全部消す」</td><td>離す。消す前に確かめる。元に戻せるようにする</td></tr><tr><td>切り口の見つからないお菓子の袋</td><td>最初に何をするかわからない画面</td><td>最初の一手だけを目立たせる</td></tr></table>
<p><b>果物で言うと:</b> 栗は、とげがあると見ればわかるので、誰も素手でつかみません。本当に困るのは、つるつるに見えて小さなとげが刺さる<b>ウチワサボテンの実</b>です。画面のとげも同じで、作った人には「つるつる」に見えています。触った人の「痛っ」だけが、場所を教えてくれます。</p>
<p><b>豆知識:</b> わかりにくいドアは、このことを本に書いた研究者ドナルド・ノーマンの名前から、「ノーマンドア」と呼ばれています。</p>
<p><b>やってみる:</b> 今日1日で「あれ？」と手が止まった物を、3つメモしてください。ドア、券売機、リモコン、何でもかまいません。「何を予想して、何が起きたか」まで書けたら、もう画面のとげも見つけられます。</p>` };

HELP.ui34 = e => {
  const S = [["0秒","","—","予約の画面を、友だちに使ってもらいます。「1手進める」で、手の動きと心の中を同時に見ます。",""],
    ["4秒","日付の欄を押す","「土曜だから、2日と」","ここまでは順調です。口を出さず、時間だけ見ます。",""],
    ["9秒","手が止まる","「2日？ 01/02？ どう書くの？」","1つ目の発見です。本人は何も言いませんが、指が宙で止まっています。","日付の書き方の例がない"],
    ["21秒","「2」と入れて、送信を押す","「押せた……のかな？」","画面は何も変わりません。2つ目の発見です。","押しても反応がない"],
    ["24秒","送信をもう一度押す","「反応しない。壊れた？」","二度押しは「反応が足りない」のサインです。原因は、1つ前の手と同じです。",""],
    ["26秒","「エラー」と出る","「私、何か悪いことした？」","3つ目の発見です。何をどう直すかが書かれていません。","エラーに直し方がない"],
    ["その後","理由を聞く","「日付を選べると思ってた」","予想がわかれば、直し方が決まります。日付は選ぶ形に。押したら「送っています」。エラーには「日付を選んでください」。",""]];
  steps(e, S.length, i => { const s = S[i], hot = "outline:3px solid #d6336c;outline-offset:1px;", f = S.slice(1,i+1).map(x=>x[4]).filter(Boolean);
    return scr(line("予約","font-weight:700;font-size:16px")+line("日付","margin-top:6px")+`<i style="border:1px solid #777;border-radius:6px;padding:4px 8px;min-height:30px;${i===1||i===2?hot:""}">${i>=3?"2":"&nbsp;"}</i>`+`<i style="background:#5b6472;color:#fff;border-radius:8px;text-align:center;padding:6px;margin-top:10px;${i===3||i===4?hot:""}">送信</i>`+line(i>=5?"エラー":"&nbsp;",`color:#c22;margin-top:6px;${i===5?hot:""}`)) +
      `<table><tr><th>時間</th><td>${s[0]}</td></tr><tr><th>見える動き</th><td>${s[1]||"—"}</td></tr><tr><th>心の中</th><td>${s[2]}</td></tr></table><p aria-live="polite">${s[3]}</p>${f.length?`<p><b>メモに残すこと</b></p><ul>${f.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}` }) };

HELP.ui35 = e => { const bad = scr(line("会員登録","font-size:13px")+line("電話","margin-top:6px")+`<i style="border:1px solid #999;padding:3px 6px">090-0000</i>`+line("エラー: 不正な値","color:#c22")+`<i style="margin-top:10px;font-size:12px"><span style="color:#777">送信</span> <span style="color:#777">消去</span></i>`);
  const good = scr(line("会員登録","font-weight:700;font-size:16px")+line("電話番号(数字だけ、11けた)","margin-top:6px")+`<i style="border:2px solid #c22;border-radius:6px;padding:6px">0900000</i>`+line("あと4けた足りません","color:#b51c1c;font-weight:700")+fake("登録する")+line("入力を消す","margin-top:14px;color:#2b4acb;text-decoration:underline"));
  e.innerHTML = `<p>同じ登録画面です。左のとげを、先に3つ探してから下の表を見てください。</p><div class="two"><figure><figcaption>とげのある画面</figcaption>${bad}</figure><figure><figcaption>とげを抜いた画面</figcaption>${good}</figure></div>
<table><tr><th>比べる所</th><th>とげ</th><th>抜いた後</th></tr><tr><th>押せる形</th><td>うすい文字だけ。押せると気づかない</td><td>色のついた、大きなボタン</td></tr><tr><th>ボタンの言葉</th><td>送信(何を？)</td><td>登録する</td></tr><tr><th>入れ方</th><td>送ってから怒られる</td><td>入れる前に、けた数がわかる</td></tr><tr><th>エラー</th><td>「不正な値」と責める</td><td>あと何をすればよいか伝える</td></tr><tr><th>危ない操作</th><td>「消去」が隣にあり、押し間違える</td><td>離して、控えめにする</td></tr></table>
<p><b>感想と発見も、並べると違いが見えます。</b></p><table><tr><th>ただの感想</th><th>使える発見</th></tr><tr><td>なんか使いにくい</td><td>電話の欄で2回入れ直した</td></tr><tr><td>もっとおしゃれに</td><td>「送信」がボタンだと気づくまで8秒かかった</td></tr><tr><td>わかりやすかった</td><td>一度も止まらず、20秒で終わった</td></tr></table>
<p><b>コツ:</b> 発見は「<b>どこで、何をした</b>」で書きます。そうすると、直した後に同じ場面をもう一度見て、良くなったか比べられます。</p>` };

HELP.ui36 = e => { let fixed = false, msg = "", v = "";
  const draw = foc => { e.innerHTML = `<p>最後に手に入るのは、下のような<b>「直す前と後」の1組</b>です。郵便番号に <b>123</b> と入れて押し、2つを比べてください。</p>
<div class="row"><button data-x="0" aria-pressed="${!fixed}">直す前</button><button data-x="1" aria-pressed="${fixed}">直した後</button></div>
<div class="app"><label for="zp1">${fixed?"郵便番号(数字7けた。例: 1000001)":"郵便番号"}</label><input type="text" id="zp1" inputmode="numeric" autocomplete="off" maxlength="12"><button id="zsend">${fixed?"住所を探す":"OK"}</button><p id="zr" role="status"></p></div>
<table><tr><th>観察の記録(見本)</th><th>直す前</th><th>直した後</th></tr><tr><th>止まった所</th><td>郵便番号の欄</td><td>なし</td></tr><tr><th>理由</th><td>ハイフンが要るか不明。エラーを見ても直せない</td><td>けた数と例がある。何が足りないか出る</td></tr></table>
<p>直したのは、<b>言葉を3か所だけ</b>です。欄の名前、ボタン、エラー。作り直しはしていません。</p>
<p><b>逆にたどると、進め方はこうです。</b></p><ol><li>もう一度使ってもらい、止まらないことを見る。</li><li>その前に、1か所だけ直す。</li><li>その前に、3つの中からいちばん困る物を選ぶ。</li><li>その前に、手が止まった所を3つ書く。</li><li>その前に、1人に頼んで、黙って見る。<b>ここが出発点です。</b></li></ol><p><b>軽く始めるなら:</b> 今日は、頼む相手の名前を1人書くだけで大丈夫です。</p>`;
    $("#zp1").value = v; $("#zr").textContent = msg; $("#zp1").oninput = x => { v = x.target.value };
    e.querySelectorAll("[data-x]").forEach(b => b.onclick = () => { fixed = b.dataset.x === "1"; msg = ""; draw(`[data-x="${b.dataset.x}"]`) });
    $("#zsend").onclick = () => { const raw = v.normalize("NFKC").trim(), n = raw.replace(/[-ー−‐\s]/g,"");
      if (!fixed) msg = /^\d{3}-\d{4}$/.test(v) ? "OK" : "入力エラー(E-102)";
      else msg = !n ? "郵便番号を入れてください。" : /\D/.test(n) ? "数字だけで入れてください。" : n.length < 7 ? `あと${7-n.length}けた足りません。` : n.length > 7 ? `${n.length-7}けた多いようです。` : "7けたそろいました。住所を探せます。";
      $("#zr").textContent = msg };
    if (foc) $(foc).focus() };
  draw() };

HELP.ui37 = e => { const m = byId("ui3"), T = {a:["うすい文字","背景と似た色で、読めませんでした。文字を濃くします。"],b:["意味のわからない言葉","「実行」では、何が起きるか不明です。「写真を送る」にします。"],c:["危ないお隣さん","送るボタンの隣に「全部消す」。離して、消す前に確かめます。"]}; let got = [], last = "";
  const draw = foc => { const win = got.length === 3, mark = k => got.includes(k) ? "outline:3px solid #2b8a5a;outline-offset:2px;" : "";
    const b = (k,t,s) => `<button data-t="${k}" aria-pressed="${got.includes(k)}" style="${s}${mark(k)}">${got.includes(k)?"✓ ":""}${t}</button>`;
    e.innerHTML = `<div class="manga"><div>${sprite(m)}<p>「さわってほしいだけなのに、みんな痛がるんだ」</p></div><div><p>作った人は言う。「私は使えるよ？」<br>とげは、作った人には見えない。</p></div></div>
<p><b>ゲーム:</b> この画面に、とげが3本あります。あやしい所を押して抜いてください。(${got.length} / 3)</p>
<div class="mk" style="padding:14px;display:grid;gap:12px">${b("ok","写真を送る画面","background:#fff;color:#222;border:0;font-size:17px;text-align:left;padding:4px;")}${b("a","写真は10枚まで選べます",`background:#fff;color:${got.includes("a")?"#222":"#c9c9c9"};border:0;font-weight:400;text-align:left;padding:4px;`)}<div style="display:grid;grid-template-columns:1fr 1fr;gap:${got.includes("c")?28:4}px">${b("b",got.includes("b")?"写真を送る":"実行","background:#3b5bdb;color:#fff;border:0;padding:8px;")}${b("c","全部消す",got.includes("c")?"background:#fff;color:#a61e1e;border:1px solid #a61e1e;padding:8px;":"background:#3b5bdb;color:#fff;border:0;padding:8px;")}</div></div><p role="status">${last}</p>
<div class="manga"><div class="${win?"lit":""}"><p>${win?"黙って見ていたら、3本とも見つかった。":`残りのとげ、${3-got.length}本。`}</p></div><div class="${win?"lit":""}">${sprite(m)}<p>${win?"「もう、痛くない？」<br>「うん。押しやすいよ」":"「……ちくり」"}</p></div></div>
${win?`<p>抜き方はどれも、<b>小さな手直し</b>でした。次は本物の画面で、誰かの手が止まる所を3つ見つけてください。</p><div class="row"><button id="zre">もう一度</button></div>`:""}`;
    e.querySelectorAll("[data-t]").forEach(x => x.onclick = () => { const k = x.dataset.t; if (k === "ok") last = "ここは大丈夫。大きくて、何の画面かわかります。"; else { if (!got.includes(k)) got.push(k); last = `<b>${T[k][0]}:</b> ${T[k][1]}` } draw(`[data-t="${k}"]`) });
    if (win) $("#zre").onclick = () => { got = []; last = ""; draw('[data-t="ok"]') }; if (foc) $(foc).focus() };
  draw() };
}
