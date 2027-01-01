/* Python・英語: 教え方の中身。書き方は設計図を参照 */
{
const {HELP, $, byId, sprite, esc} = window.RQZ;

/* ---------- この分野で使い回す小さな部品 ---------- */
/* 1手ずつ進める。view(i) が i 手目の見た目を返す。n は手の数 */
const steps = (e, n, view) => { let i = 0;
  const draw = foc => { e.innerHTML = view(i) + `<div class="row"><button id="zb">戻る</button><button class="primary" id="zn">${i===n-1?"最初から":"1手進める"}</button></div>`;
    $("#zb").disabled = !i; $("#zb").onclick = () => { i--; draw(i ? "#zb" : "#zn") }; $("#zn").onclick = () => { i = (i+1)%n; draw("#zn") }; if (foc) $(foc).focus() };
  draw() };
/* コードやエラー文を1行ずつ並べる。on は光らせる行、er は赤い行(どちらも0から数える) */
const code = (t, on=[], er=[]) => `<pre class="zcode">${t.split("\n").map((l,k)=>`<span class="${on.includes(k)?"on":er.includes(k)?"er":""}">${esc(l)||" "}</span>`).join("")}</pre>`;
const link = (u, t) => `<a href="https://docs.python.org/${u}" target="_blank" rel="noopener">${t}</a>`;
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

/* ========== py1 ハコヘビ: 変数・関数・ファイル ========== */
HELP.py11 = e => { e.innerHTML = `<p>プログラムは「<b>材料を読む → 計算する → 結果を出す</b>」の3つでできています。変数、関数、ファイルは、それぞれ違う困りごとを解決するためにあります。</p>
<table><tr><th>道具</th><th>ないと困ること</th><th>すること</th></tr><tr><th>変数</th><td>計算の途中の数字を忘れてしまう</td><td>値に名前をつけて覚えておく</td></tr><tr><th>関数</th><td>同じ計算を何度も書き、直す場所も増える</td><td>手順をまとめて名前をつけ、呼ぶだけで使う</td></tr><tr><th>ファイル</th><td>プログラムが終わると、変数の中身は消える</td><td>終わった後も残る場所に置いておく</td></tr></table>
<p><b>つまずきやすい所1: 「=」は「等しい」ではありません。</b></p>${code("total = 100\ntotal = total + 50")}
<p>2行目は、算数なら変な式です。Pythonは<b>右側を先に計算</b>し、答えの150を、左の名前に入れ直します。「右から左へ入れる矢印」だと思うと読めます。</p>
<p><b>つまずきやすい所2: 関数は、書いただけでは動きません。</b></p>${code("def add_bag(price):\n    return price + 5\n\nprint(add_bag(100))")}
<p><code>def</code> は「こういう手順を覚えて」と教えているだけです。最後の行で <code>add_bag(100)</code> と<b>呼ばれて初めて</b>、100が price に入り、袋代の5を足す計算が始まります。<code>return</code> は、答えを呼んだ場所へ返す合図です。</p>
<p><b>つまずきやすい所3: ファイルから来た数字は、まだ文字です。</b>CSVの「300」は、Pythonには3つの文字に見えます。だから、足す前に <code>int("300")</code> で数に変えます。</p>` };

HELP.py12 = e => { e.innerHTML = `<p>家計簿の合計を出す道具を、動く形で最後まで書きます。</p>
<p><b>1. ファイルを作る。</b>メモ帳などで下の4行を書き、<code>kakeibo.csv</code> という名前で、プログラムと同じ場所に保存します。</p>${code("費目,金額\n食費,1200\n交通費,300\n食費,800")}
<p><b>2. プログラムを書く。</b>同じ場所に <code>kakeibo.py</code> を作ります。</p>${code(`import csv

def total_by(rows):
    totals = {}
    for row in rows:
        name = row["費目"]
        yen = int(row["金額"])
        old = totals.get(name, 0)
        totals[name] = old + yen
    return totals

with open("kakeibo.csv",
        encoding="utf-8-sig",
        newline="") as f:
    rows = list(csv.DictReader(f))

result = total_by(rows)
for name, yen in result.items():
    print(name, yen, "円")`)}
<p>「食費 2000 円」「交通費 300 円」と出れば成功です。</p>
<p><b>3. 部分ごとの意味</b></p><table><tr><th>書き方</th><th>意味</th></tr><tr><td><code>with open(…) as f</code></td><td>ファイルを開き、使い終わったら自動で閉じる</td></tr><tr><td><code>csv.DictReader</code></td><td>1行目を列の名前にして、<code>row["金額"]</code> と名前で取り出せるようにする</td></tr><tr><td><code>newline=""</code></td><td>改行の扱いを csv に任せる。公式がすすめる書き方</td></tr><tr><td><code>totals.get(name, 0)</code></td><td>その費目がまだなければ 0 を使う</td></tr></table>
<p><b>4. うまくいかない時</b></p><ul><li><b>FileNotFoundError:</b> 実行している場所にCSVがない。2つのファイルを同じフォルダに置き、そのフォルダで実行します。</li><li><b>UnicodeDecodeError:</b> 日本語の保存方法が違う。古い形式のExcelのCSVなら <code>encoding="cp932"</code> を試します。</li><li><b>KeyError: '費目'</b> 列の名前が違う。<code>print(rows[0])</code> で本当の名前を見ます。</li><li><b>ValueError:</b> 「1,200」のように、数字の中にカンマがある。<code>.replace(",", "")</code> で取ってから <code>int</code> に渡します。</li></ul>
<p><b>さらに奥へ:</b> <code>utf-8-sig</code> は、Excelが先頭につけることのある見えない印を取り除きます。文字コードを書かない時の決まりは、Python 3.15でUTF-8にそろいました。それより前の版では、パソコンによって変わります。だから、書いておくのが安全です。</p>
<p class="note">元の説明(英語): ${link("3/library/csv.html","csv の公式ページ")}</p>` };

HELP.py13 = e => { e.innerHTML = `<p>プログラムは、<b>果物でジュースを作る台所</b>と同じです。</p>
<table><tr><th>台所</th><th>プログラム</th></tr><tr><td>「りんご」とラベルを貼った容器</td><td><b>変数</b>: 値に名前をつけて置いておく</td></tr><tr><td>ミキサー</td><td><b>関数</b>: 入れると、決まった手順で変えて返す</td></tr><tr><td>ミキサーに入れる果物</td><td><b>引数</b>: 関数に渡す材料</td></tr><tr><td>出てくるジュース</td><td><b>戻り値</b>: 関数が返す答え</td></tr><tr><td>冷蔵庫</td><td><b>ファイル</b>: 台所を片づけても残る場所</td></tr></table>
<p><b>台所の失敗で考える</b></p><ul><li>容器に「あれ」と書いた → 変数の名前が <code>a</code> や <code>data2</code>。明日の自分が中身を思い出せません。</li><li>ミキサーを買っただけで、スイッチを押していない → 関数を <code>def</code> で書いただけで、呼んでいない。</li><li>ジュースができたのに、コップに注がずに片づけた → <code>return</code> を書き忘れた、または戻り値を変数に入れなかった。</li><li>箱に入ったままのりんごをミキサーに入れた → 文字のままの「300」を足そうとした。<code>int</code> で箱から出します。</li></ul>
<p><b>豆知識:</b> Pythonという名前は、ヘビからではなく、イギリスのお笑い番組「空飛ぶモンティ・パイソン」から取られました。ハコヘビは、少し気にしているそうです。</p>
<p><b>やってみる:</b> 家計簿の道具を台所の言葉で説明してみてください。「冷蔵庫から(　)を出して、(　)に入れて、(　)が出てくる」。空欄が埋まれば、もう設計はできています。</p>` };

HELP.py15 = e => { e.innerHTML = `<p>似ていて、まちがえやすい物を並べます。</p>
<p><b>1. 「見せる」と「返す」</b></p>${code("def show(a, b):\n    print(a + b)\n\ndef add(a, b):\n    return a + b")}
<table><tr><th></th><th>print</th><th>return</th></tr><tr><th>すること</th><td>画面に文字を出す</td><td>答えを、呼んだ場所へ返す</td></tr><tr><th><code>x = show(1, 2)</code> と <code>x = add(1, 2)</code></th><td>3と表示されるが、x は None(何もない)</td><td>表示はないが、x は 3</td></tr><tr><th>続きの計算</th><td>できない</td><td>できる</td></tr></table><p>計算の関数は return で返し、見せるのは最後に1回だけ。これが使い回せる形です。</p>
<p><b>2. 数字と、数字に見える文字</b></p><table><tr><th></th><th>300</th><th>"300"</th></tr><tr><th>種類</th><td>int(数)</td><td>str(文字)</td></tr><tr><th>2つを <code>+</code></th><td>600</td><td>"300300"</td></tr><tr><th>どこから来る</th><td>計算、<code>int()</code></td><td>CSV、<code>input()</code></td></tr></table>
<p><b>3. 関数に分ける前と後</b></p><table><tr><th></th><th>全部を上から書く</th><th>計算を関数に分ける</th></tr><tr><th>最初の速さ</th><td>速い</td><td>少し考える</td></tr><tr><th>来月のCSVでも使う</th><td>写して、あちこち直す</td><td>渡す物を変えるだけ</td></tr><tr><th>確かめる</th><td>ファイルがないと試せない</td><td>小さなリストを渡して試せる</td></tr></table><p>10行で終わる1回きりの作業なら、左でも十分です。</p>
<p><b>4. 数のコピーと、リストの「あだ名」</b></p>${code("a = 3\nb = a\na = 5\nprint(b)     # 3\n\nx = [3]\ny = x\nx.append(5)\nprint(y)     # [3, 5]")}<p>変数は本当は箱より<b>名札</b>に近い物です。上は名札 a を別の数に貼り直しただけ。下は、同じリストに名札が2枚あるので、中身を足すと両方から見えます。別々にしたい時は <code>y = x.copy()</code> です。</p>` };

HELP.py16 = e => { let rows = [["食費",1200],["交通費",300],["食費",800]], cut = false;
  const K = [["食費",500],["交通費",200],["本",900]];
  const draw = foc => { const t = {}; rows.forEach(([n,y]) => { t[n] = (t[n]||0)+y });
    e.innerHTML = `<p>完成品はこれです。買い物を足すと、すぐに費目ごとの合計が変わります。</p>
<div class="app ${cut?"cut":""}"><div class="part"><b>kakeibo.csv</b><small>ファイル: 終わっても残る材料</small></div>${code("費目,金額\n"+rows.map(r=>r.join(",")).join("\n"),rows.length>3?[rows.length]:[])}<div class="part"><b>total_by(rows)</b><small>関数: 行を渡すと、合計を返す</small></div>${code(Object.entries(t).map(([n,y])=>`${n} ${y} 円`).join("\n"))}<div class="part"><b>合わせて ${Object.values(t).reduce((a,b)=>a+b,0).toLocaleString()}円</b><small>変数: 返ってきた答えに名前をつけて使う</small></div></div>
<div class="row">${K.map((k,i)=>`<button data-k="${i}" ${rows.length>7?"disabled":""}>${k[0]} ${k[1]}円を足す</button>`).join("")}<button id="zre">元に戻す</button></div><div class="row"><button id="zcut" aria-pressed="${cut}">どこが何の役目かを見せる</button></div><p class="note" role="status">今は${rows.length}件です。${rows.length>7?"見本なので、ここまでにします。":""}</p>
<p><b>逆にたどると、作る順番はこうです。</b></p><ol><li>CSVを3行だけ作る。答えは先に手で計算しておく。</li><li>1行目を画面に出す。これで「読めた」とわかる。</li><li>金額だけを全部足す。費目はまだ気にしない。</li><li>費目ごとに分けて足す。手で計算した答えと比べる。</li><li>計算の部分を <code>total_by</code> という関数に移す。答えが変わらなければ完成。</li></ol>
<p><b>軽く始めるなら:</b> 今日は1番と2番だけ。2番は、たった3行です。</p>${code('with open("kakeibo.csv",\n        encoding="utf-8-sig") as f:\n    print(f.readline())')}`;
    e.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { rows.push(K[+b.dataset.k]); draw(rows.length>7 ? "#zre" : `[data-k="${b.dataset.k}"]`) });
    $("#zre").onclick = () => { rows = rows.slice(0,3); draw("#zre") }; $("#zcut").onclick = () => { cut = !cut; draw("#zcut") }; if (foc) $(foc).focus() };
  draw() };

HELP.py17 = e => quiz(e, byId("py1"), [
  [code("total = 100\ntotal = total + 50\nprint(total)")+"<p>画面に出るのは？</p>",["100","150","エラー"],1,"右側の 100 + 50 を先に計算して、total に入れ直しました。","「=」は、右の答えを左に入れる合図です。右側から読んでみてください。"],
  [code("a = 3\nb = a\na = 5\nprint(b)")+"<p>b の中身は？</p>",["3","5"],0,"b には、その時の 3 が入りました。後から a を変えても、b はそのままです。","2行目が動いた時、a は何でしたか？"],
  [code("def add(x):\n    x + 1\n\nprint(add(3))")+"<p>画面に出るのは？</p>",["4","None(何もない)"],1,"計算はしたのに、<b>return</b> がないので、答えは返ってきませんでした。","2行目を、よく見てください。答えを返す合図はありますか？"]],
  ["「箱の中、のぞいてもいいよ。当てられたらね」","雨音のする倉庫。箱が3つ、ふたを閉じて並んでいる。"],
  ["3つの箱が、内側から光った。","「中身がわかる箱は、もうこわくないね」","<b>右から左へ入れる。入れた時の値が残る。return で返す。</b>この3つで、家計簿の道具は読めるようになります。"]);

/* ========== py2 アカモジオニ: エラー文の読み方 ========== */
HELP.py21 = e => { e.innerHTML = `<p>エラーは、Pythonが<b>「これ以上は、勝手に決めずに止まります」</b>と言っている状態です。まちがったまま進んで、おかしな合計を出すより、ずっと親切です。</p>
<p><b>止まる時は、2回あります。</b></p><table><tr><th></th><th>読む時に止まる</th><th>動かす途中で止まる</th></tr><tr><th>例</th><td>SyntaxError</td><td>NameError、TypeError など(<b>例外</b>)</td></tr><tr><th>原因</th><td>カッコやコロンが足りず、文として読めない</td><td>文は読めたが、その値では実行できない</td></tr><tr><th>それまでの行</th><td>1行も動いていない</td><td>止まる前までは動いている</td></tr></table><p>だから「1行目の print も出ない」なら、書き方のまちがいを先に疑います。</p>
<p><b>なぜ、あんなに長いのか</b></p><ol><li>関数Aが関数Bを呼ぶと、Pythonは「終わったらAのここへ戻る」と積み重ねて覚えます。</li><li>Bの中で困ると、その積み重ねを上から順に書き出します。これが<b>トレースバック</b>(たどってきた道)です。</li><li>最後に、いちばん大事な「何が起きたか」を書きます。</li></ol><p>つまり長いのは、怒っているからではなく、<b>道順を全部残してくれている</b>からです。いちばん下が結論なので、下から読みます。</p>
<p><b>なぜ、教えられた行が正しく見えることがあるのか:</b> Pythonが書くのは「まちがえた場所」ではなく、<b>「困ったと気づいた場所」</b>だからです。3行目で文字のまま入れた値に、10行目の足し算で初めて気づく、ということが起きます。その行に出てくる変数が、どこで作られたかを上へたどります。</p>
<p class="note">元の説明(英語): ${link("3/tutorial/errors.html","公式チュートリアルのエラーの章")}。最後の行が何が起きたかを示すこと、印の場所が直す場所とは限らないことが書かれています。</p>` };

HELP.py23 = e => { e.innerHTML = `<p>エラー文は、<b>届けられなかった荷物につく「返送票」</b>です。配達の人は怒っていません。直して出し直せるように、理由を書いてくれています。</p>
<table><tr><th>返送票</th><th>エラー文</th></tr><tr><td>「あて先が見つかりません」</td><td><b>種類</b>: NameError など、一番下の行の左側</td></tr><tr><td>「みかん町に『りんご様』はいません。『りんこ様』では？」</td><td><b>理由</b>: 一番下の行の右側</td></tr><tr><td>「4丁目で止まりました」</td><td><b>場所</b>: line 4</td></tr><tr><td>通ってきた営業所の一覧</td><td><b>トレースバック</b>: 関数を呼んだ順番</td></tr></table>
<p><b>荷物で覚える、よくあるエラー</b></p><ul><li><b>NameError:</b> その名前の人がいない。たいてい書きまちがいです。</li><li><b>TypeError:</b> 冷蔵の荷物を、常温のトラックに載せた。文字と数を混ぜて足した時です。</li><li><b>ValueError:</b> 郵便番号の欄に「みかん」と書いた。欄は合っていても、中身が変です。</li><li><b>IndexError:</b> 3階建てなのに、5階の部屋を書いた。</li><li><b>FileNotFoundError:</b> 荷物を取りに行ったら、置き場所が空だった。</li></ul>
<p><b>豆知識:</b> プログラムのまちがいを「バグ(虫)」と呼びます。1947年には、計算機の中から本物の蛾が見つかり、「虫が実際に見つかった最初の例」と書いて記録帳に貼られました。言葉はその前からあったので、書いた人の冗談です。</p>
<p><b>やってみる:</b> 次に赤い文字が出たら、声に出して「(　)丁目で、(　)が見つからなかったんですね」と返事をしてください。返事ができたら、もう半分直っています。</p>` };

HELP.py24 = e => {
  const src = 'def total(prices):\n    answer = 0\n    for p in prices:\n        answer = answer + p\n    return answer\n\nbasket = [120, "300", 80]\nprint(total(basket))';
  const err = 'Traceback (most recent call last):\n  File "kago.py", line 8, in <module>\n    print(total(basket))\n          ~~~~~^^^^^^^^\n  File "kago.py", line 4, in total\n    answer = answer + p\n             ~~~~~~~^~~\nTypeError: unsupported operand\n  type(s) for +: \'int\' and \'str\'';
  const S = [[[],[],"動かしたら、赤い文字が出ました。「1手進める」で、<b>下から</b>読みます。"],
    [[],[7,8],"<b>何が起きた？</b> 最後の行です。TypeError は「種類が合わない」。int(数)と str(文字)は + で足せない、と言っています。"],
    [[3],[4,5,6],"<b>どこで気づいた？</b> 1つ上の File を見ます。4行目、total の中です。^ の印は + を指しています。"],
    [[2,3],[5],"<b>どちらが文字？</b> answer は 0 から始まるので数です。すると、文字なのは p のほうです。"],
    [[7],[1,2,3],"<b>p はどこから来た？</b> さらに上の File を見ます。8行目で basket を渡していました。"],
    [[6],[],"<b>見つけました。</b>7行目の \"300\" だけが引用符つきです。エラー文に7行目は出てきません。気づいた場所と、原因の場所は違うのです。"],
    [[6],[],"<b>1か所だけ直します。</b>引用符を取って、もう一度動かします。画面に <b>500</b> と出ました。"]];
  steps(e, S.length, i => { const s = S[i], fixed = i === S.length-1;
    return `<b>kago.py</b>${code((fixed?src.replace('"300"','300'):src).split("\n").map((l,k)=>`${k+1} ${l}`).join("\n"),s[0])}<b>${fixed?"結果":"エラー文"}</b>${fixed?code("500"):code(err,s[1],[7,8])}<p aria-live="polite">${s[2]}</p>${i?"":'<p class="note">最後の1行は、見やすいように2行に分けています。</p>'}` }) };

HELP.py25 = e => { e.innerHTML = `<p>似たエラーを並べると、最初に見る所の違いがわかります。</p>
<p><b>「ない」の3兄弟</b></p><table><tr><th>種類</th><th>何がない？ と、起こす例</th></tr><tr><th>NameError</th><td>変数や関数の名前<br><code>prnt("a")</code></td></tr><tr><th>AttributeError</th><td>その物が持つ機能<br><code>"a".appendd(1)</code></td></tr><tr><th>KeyError</th><td>辞書の中の鍵<br><code>row["食品"]</code></td></tr></table>
<p><b>「合わない」の2人</b></p><table><tr><th></th><th>TypeError</th><th>ValueError</th></tr><tr><th>意味</th><td>物の<b>種類</b>が違う</td><td>種類は合うが、<b>中身</b>が変</td></tr><tr><th>例</th><td><code>"合計" + 5</code></td><td><code>int("1,200")</code></td></tr><tr><th>直し方</th><td><code>str(5)</code> や <code>int()</code> で種類をそろえる</td><td>カンマや空の文字を取り除く</td></tr></table>
<p><b>直し方の違い</b></p><table><tr><th>場面</th><th>迷う直し方</th><th>進む直し方</th></tr><tr><th>最初に</th><td>赤い文字を閉じて、勘で変える</td><td>一番下の行を声に出して読む</td></tr><tr><th>変える数</th><td>3か所を同時に</td><td>1か所だけ変えて、動かす</td></tr><tr><th>わからない時</th><td><code>except: pass</code> で隠す</td><td><code>repr(p)</code> を print して中身を見る(文字なら引用符がつく)</td></tr><tr><th>検索</th><td>「Python 動かない」</td><td>種類と理由を、自分のファイル名を除いて入れる</td></tr></table>
<p><b>メモの違い</b></p><table><tr><th>役に立ちにくい</th><th>次の自分が助かる</th></tr><tr><td>エラーが出たので直した</td><td>TypeError: int と str → CSVの数字は文字。int() を通す</td></tr></table>
<p><b>コツ:</b> 直した後に<b>別の</b>エラーが出たら、それは失敗ではなく前進です。1つ目の壁は越えています。</p>` };

HELP.py26 = e => { let k = -1; const seen = [];
  const base = ["prices = [120, 300]","total = sum(prices)",'print("合計", total)'];
  const B = [["カッコを1つ消す",0,"prices = [120, 300",'  File "kago.py", line 1\n    prices = [120, 300\n             ^\nSyntaxError: \'[\' was never closed',"SyntaxError: '[' が閉じていない → 1行目に ] を足す"],
    ["文字を1つ消す",2,'print("合計", totl)','Traceback (most recent call last):\n  File "kago.py", line 3, in <module>\n    print("合計", totl)\n                  ^^^^\nNameError: name \'totl\' is not defined.\n  Did you mean: \'total\'?',"NameError: totl という名前はない → つづりを total に直す"],
    ["数字を引用符で囲む",0,'prices = [120, "300"]','Traceback (most recent call last):\n  File "kago.py", line 2, in <module>\n    total = sum(prices)\nTypeError: unsupported operand\n  type(s) for +: \'int\' and \'str\'',"TypeError: 数と文字は足せない → 気づいたのは2行目、原因は1行目の \"300\""]];
  const draw = foc => { const b = B[k], all = seen.length === 3;
    e.innerHTML = `<p>最後に手に入るのは、下のような<b>「自分だけのエラー帳」</b>です。3つのボタンでわざと壊して、エラー帳を埋めてください。</p>
<div class="row">${B.map((x,i)=>`<button data-k="${i}" aria-pressed="${i===k}">${x[0]}</button>`).join("")}<button id="zre">元に直す</button></div>${code(base.map((l,i)=>b&&b[1]===i?b[2]:l).join("\n"),b?[b[1]]:[])}<div role="status">${b?code(b[3],[],[b[3].split("\n").findIndex(l=>/^\w+Error/.test(l))]):code("合計 420")}</div>
<p><b>エラー帳(${seen.length} / 3)</b></p><ul>${seen.length?seen.map(i=>`<li>${esc(B[i][4])}</li>`).join(""):"<li>まだ白紙です。</li>"}</ul>${all?"<p>3行そろいました。<b>壊し方を知っている物は、直せます。</b></p>":""}<p class="note">長い行は折り返し、印の一部は省いています。</p>
<p><b>逆にたどると、進め方はこうです。</b></p><ol><li>初めて見るエラーを自力で直し、エラー帳に1行書く。</li><li>その前に、種類、場所、理由を言えるようにする。</li><li>その前に、答えを知っているエラーで読む練習をする。</li><li>その前に、動くコードを1文字だけ壊す。<b>ここが出発点です。</b></li></ol><p><b>軽く始めるなら:</b> 今日は1文字消して、一番下の行を読み、元に戻す。1分で終わります。</p>`;
    e.querySelectorAll("[data-k]").forEach(x => x.onclick = () => { k = +x.dataset.k; if (!seen.includes(k)) seen.push(k); draw(`[data-k="${k}"]`) });
    $("#zre").onclick = () => { k = -1; draw("#zre") }; if (foc) $(foc).focus() };
  draw() };

HELP.py27 = e => { const t = 'Traceback (most recent call last):\n  File "mise.py", line 4, in <module>\n    yen = int("1,200")\nValueError: invalid literal for int()\n  with base 10: \'1,200\'';
  quiz(e, byId("py2"), [
  [code(t,[],[3,4])+"<p>オニは、<b>何が起きた</b>と言っている？</p>",["Traceback","ValueError","mise.py"],1,"一番下の行の左側が、種類です。ValueError は「中身が変」でした。","オニの話は、一番下から聞いてください。"],
  [code(t,[1,2],[3,4])+"<p>オニは、<b>どこを見て</b>と言っている？</p>",["4行目","10行目","1200行目"],0,"「line 4」が場所です。base 10 の10は「ふつうの10進数として」という意味で、行番号ではありません。","line という言葉の、すぐ後ろの数字です。"],
  [code(t,[2],[3,4])+"<p>では、<b>何を直す</b>？</p>",["int を消す","数字の中のカンマを取る","4行目を消す"],1,"「1,200」はカンマのせいで、数に変えられませんでした。取れば 1200 になります。","エラー文の最後に、困った文字がそのまま書いてあります。"]],
  ["「グオオオ! ヴァリュー! エラアア!」","町の人は逃げ出した。でも、あなたは立ち止まって聞いた。「もう一度、ゆっくり言って」"],
  ["赤い光が、やわらかい灯りに変わった。","「やっと、最後まで聞いてくれた」","<b>種類、場所、理由。</b>この3つを聞き取れば、オニの叫びは道案内になります。"]) };

/* ========== py3 ヨミフクロウ: 英語の公式ドキュメント ========== */
HELP.py31 = e => { e.innerHTML = `<p>公式ドキュメントが読みにくいのは、あなたの英語のせいだけではありません。<b>物語ではなく、辞書として書かれている</b>からです。最初から最後まで読む物ではなく、必要な1か所を引く物です。</p>
<p><b>関数の説明は、いつも同じ形です。</b></p>${code("sorted(iterable, /, *,\n  key=None, reverse=False)\nReturn a new sorted list from\nthe items in iterable.",[0,1])}
<table><tr><th>場所</th><th>わかること</th></tr><tr><th>カッコの前</th><td>関数の名前</td></tr><tr><th>カッコの中</th><td><b>引数</b>: 何を渡せるか</td></tr><tr><th>= がついた物</th><td>省略できる。書かなければ、= の右の値が使われる</td></tr><tr><th>最初の文の Return の後ろ</th><td><b>戻り値</b>: 何が返ってくるか</td></tr></table>
<p><b>なぜ、形がそろっているのか:</b> 使う人が知りたいことは、いつも「何を渡すと、何が返る？」だからです。形を1回覚えると、知らない関数でも同じ場所を見るだけですみます。</p>
<p><b>なぜ、公式を見るのか</b></p><ol><li>Pythonは毎年新しくなり、書き方や決まりが少しずつ変わる。</li><li>個人の記事は、書かれた時のまま止まっていることがある。</li><li>公式ページは版ごとに分かれ、「Changed in version 3.8」のように、いつ変わったかも書いてある。</li></ol>
<p><b>英語は全部読まなくて大丈夫です。</b>見る順番は、例のコード、カッコの中、Return の文。この3か所で足りなければ、初めて残りを読みます。</p>` };

HELP.py32 = e => { e.innerHTML = `<p>「金額の大きい順に並べたい」を例に、探す所から動かす所まで進みます。</p>
<ol><li><b>開く。</b>${link("3/","docs.python.org/3")} を開き、検索の欄に <code>sorted</code> と入れます。名前を知らない時は、先に「Python 並べ替え」で検索し、<b>関数の名前だけ</b>を拾ってから公式へ行きます。</li><li><b>版を見る。</b>ページの上のほうに版の番号があります。自分の版は <code>python --version</code> でわかります(パソコンによっては <code>python3</code> や <code>py</code>)。</li><li><b>カッコの中を見る。</b><code>sorted(iterable, /, *, key=None, reverse=False)</code></li><li><b>必要な引数の文だけ読む。</b>「<i>reverse is a boolean value. If set to True, then the list elements are sorted as if each comparison were reversed.</i>」つまり、True にすると逆の順です。</li><li><b>小さく動かす。</b>自分のデータの前に、3個の数で試します。</li></ol>${code("yen = [300, 1200, 80]\nbig = sorted(yen, reverse=True)\nprint(big)\n# [1200, 300, 80]")}
<p><b>カッコの中の記号</b></p><table><tr><th>記号</th><th>意味</th></tr><tr><td><code>key=None</code></td><td>省略できる。省くと None を渡したのと同じ</td></tr><tr><td><code>/</code></td><td>これより前は、名前をつけずに渡す</td></tr><tr><td><code>*</code></td><td>これより後は、<code>reverse=True</code> のように名前が必要。<code>sorted(yen, True)</code> はエラー</td></tr><tr><td><code>*args</code></td><td>いくつでも渡せる</td></tr></table>
<p><b>よく出る英語。まずこの10個</b></p><table><tr><th>英語</th><th>意味</th></tr><tr><td>argument / parameter</td><td>引数(渡す値 / 受け取る側の名前)</td></tr><tr><td>return</td><td>返す</td></tr><tr><td>iterable</td><td>1つずつ取り出せる物(リスト、文字列など)</td></tr><tr><td>optional</td><td>なくてもよい</td></tr><tr><td>default</td><td>書かなかった時の値</td></tr><tr><td>omitted</td><td>省略された</td></tr><tr><td>specify</td><td>指定する</td></tr><tr><td>raise</td><td>エラーを起こす</td></tr><tr><td>in place</td><td>元の物をその場で書きかえる</td></tr><tr><td>deprecated</td><td>もうすすめない。別の方法を使う</td></tr></table>
<p><b>さらに奥へ:</b> 日本語版は ${link("ja/3/","docs.python.org/ja/3")} にあります。有志の翻訳なので、英語のまま残る所や、少し古い所もあります。先に日本語で意味をつかみ、英語の同じ場所を見ると、言葉が早く身につきます。パソコンの中でも、Pythonで <code>help(sorted)</code> と打つと、短い説明が出ます。</p>
<p class="note">引用元(英語): ${link("3/library/functions.html#sorted","sorted の公式の説明")}、${link("3/glossary.html","用語集")}</p>` };

HELP.py33 = e => { e.innerHTML = `<p>公式ドキュメントは、<b>ジューサーの取扱説明書</b>です。小説のように最初から読む人は、ほとんどいません。</p>
<table><tr><th>取扱説明書</th><th>公式ドキュメント</th></tr><tr><td>「入れられる物: りんご、みかん」</td><td><b>引数</b>: 何を渡せるか</td></tr><tr><td>「出てくる物: ジュース」</td><td><b>戻り値</b>: Return の後ろ</td></tr><tr><td>「氷(なくてもよい)」</td><td><b>省略できる引数</b>: key=None など</td></tr><tr><td>「種は入れないでください」</td><td><b>エラーになる条件</b>: raise や ValueError の文</td></tr><tr><td>かんたんレシピの写真</td><td><b>例のコード</b>: &gt;&gt;&gt; で始まる行</td></tr></table>
<p><b>外国の説明書でも使える理由:</b> 図と、入れる物、出てくる物さえわかれば、ジュースは作れます。英語のページも同じです。</p>
<p><b>読み方の失敗で考える</b></p><ul><li>説明書を1ページ目から読み、途中で眠った → 目次や検索で、使う機能だけを開けばよかった。</li><li>別の型番の説明書を読んでいた → 自分のPythonと、ページの版が違った。</li><li>友だちの古いメモを信じて、ボタンが見つからない → 記事が古い。公式で確かめる。</li><li>りんごを丸ごと入れて止まった → 「切ってから」の一文を見落とした。引数の種類を見る。</li></ul>
<p><b>豆知識:</b> フクロウは、目玉をほとんど動かせません。その代わり、首を左右に270度ほど回して、見たい物をまっすぐ見ます。ヨミフクロウの読み方も同じで、ページ全体をきょろきょろせず、<b>見たい1か所に顔を向けます</b>。</p>
<p><b>やってみる:</b> よく使う <code>len</code> の説明を、「入れる物」「出てくる物」の2つだけで言ってみてください。その後で公式を開くと、もう知っていることが書いてあります。</p>` };

HELP.py34 = e => {
  const P = ["round(","number",", ","ndigits=None",")"], T = ["Return number rounded to ndigits precision after the decimal point."," If ndigits is omitted or is None, it returns the nearest integer to its input."];
  const S = [["",[],"","「小数を丸めたい」と思って、公式の round を開きました。「1手進める」で、フクロウの目が動く順に見ます。"],
    ["p",[0],"","<b>名前。</b>round は「丸める」。探していた関数だと確かめます。"],
    ["p",[1],"","<b>1つ目の引数。</b>number は数。= がないので、必ず渡します。"],
    ["p",[3],"","<b>2つ目の引数。</b>ndigits は「けたの数」。=None があるので、省略できます。"],
    ["t",[0],"round(3.14159, 2)\n# 3.14","<b>最初の文。</b>Return の後ろが戻り値です。「number を、小数点の後ろ ndigits けたに丸めて返す」。動かすと、そのとおりでした。"],
    ["t",[1],"round(3.14159)\n# 3","<b>次の文。</b>omitted は「省略された」。ndigits を書かないと、いちばん近い整数が返ります。"],
    ["",[],"round(2.5)\n# 2","<b>予想と違う時こそ、続きを読みます。</b>3ではなく2でした。続きに「<i>rounding is done toward the even choice</i>」とあります。ちょうど真ん中なら、偶数のほうに丸める決まりです。"]];
  steps(e, S.length, i => { const s = S[i], g = (f,k) => s[0]===f&&s[1].includes(k) ? ' style="background:var(--gold);color:#1d2433;border-radius:4px"' : "";
    return `<div class="hash">${P.map((x,k)=>`<span${g("p",k)}>${x}</span>`).join("")}</div><p>${T.map((x,k)=>`<span${g("t",k)} lang="en">${x}</span>`).join("")}</p>${s[2]?code(s[2]):""}<p aria-live="polite">${s[3]}</p>${i===S.length-1?`<p>引数が2つ、戻り値が1つ、注意が1つ。<b>これで、この関数は読めました。</b></p>`:""}<p class="note">引用元: ${link("3/library/functions.html#round","round の公式の説明")}</p>` }) };

HELP.py35 = e => { e.innerHTML = `<p>名前がそっくりな2つの関数です。違いは、英語の<b>最初の文</b>に出ています。</p>
${code("a = [3, 1, 2]\nprint(sorted(a))  # [1, 2, 3]\nprint(a)          # [3, 1, 2]\n\nb = [3, 1, 2]\nprint(b.sort())   # None\nprint(b)          # [1, 2, 3]")}
<table><tr><th></th><th>sorted(a)</th><th>a.sort()</th></tr><tr><th>説明の言葉</th><td>Return a <b>new</b> sorted list(新しいリストを返す)</td><td>sorts the list <b>in place</b>(その場で並べ替える)</td></tr><tr><th>戻り値</th><td>並べ替えた新しいリスト</td><td>None(何もない)</td></tr><tr><th>元のリスト</th><td>変わらない</td><td>変わる</td></tr><tr><th>よくある失敗</th><td>結果を変数に入れ忘れる</td><td><code>a = a.sort()</code> で中身を失う</td></tr></table>
<p><b>公式の中にも、種類があります。</b></p><table><tr><th>ページ</th><th>向いている時</th></tr><tr><th>Tutorial</th><td>初めて学ぶ。順番に読める</td></tr><tr><th>Library reference</th><td>関数を1つ調べる。いちばんよく使う</td></tr><tr><th>HOWTO</th><td>並べ替えなど、1つの話題を深く知る</td></tr><tr><th>Glossary</th><td>iterable などの言葉の意味を引く</td></tr></table>
<p><b>調べ方にも、向き不向きがあります。</b></p><table><tr><th></th><th>公式</th><th>個人の記事やAI</th></tr><tr><th>得意</th><td>正確な引数と戻り値</td><td>やりたいことから、関数の名前を見つける</td></tr><tr><th>苦手</th><td>最初の一歩には言葉が固い</td><td>古い、またはまちがっていることがある</td></tr><tr><th>使う順番</th><td>2番目。確かめる</td><td>1番目。当たりをつける</td></tr></table>
<p><b>見分けるコツ:</b> 最初の文が <b>Return</b> で始まるなら、結果を変数で受け取ります。<b>in place</b> とあれば、受け取らずに元の物を見ます。</p>
<p class="note">元の説明(英語): ${link("3/howto/sorting.html","並べ替えの HOWTO")}</p>` };

HELP.py36 = e => { let k = 0, cut = false;
  const F = [["sum","1つずつ取り出せる物、足し始めの数(省略すると0)","合計","sum([120, 300, 80])","500","sum(iterable, /, start=0)","Sums start and the items of an iterable from left to right and returns the total."],
    ["max","1つずつ取り出せる物、または2つ以上の値","いちばん大きい物","max([120, 300, 80])","300","max(iterable, *, key=None)","Return the largest item in an iterable or the largest of two or more arguments."],
    ["sorted","1つずつ取り出せる物、並べ方(省略できる)","並べ替えた新しいリスト","sorted([120, 300, 80])","[80, 120, 300]","sorted(iterable, /, *, key=None, reverse=False)","Return a new sorted list from the items in iterable."]];
  const draw = foc => { const f = F[k], src = (t) => cut ? `<br><small lang="en" style="color:var(--gold);overflow-wrap:anywhere">${t}</small>` : "";
    e.innerHTML = `<p>最後に手に入るのは、下のような<b>「関数カード」</b>です。4行だけ。これが書ければ、その関数はもう使えます。</p><div class="row">${F.map((x,i)=>`<button data-k="${i}" aria-pressed="${i===k}">${x[0]}</button>`).join("")}</div>
<div class="app"><table><tr><th>名前</th><td><b>${f[0]}</b></td></tr><tr><th>渡す物</th><td>${f[1]}${src(f[5])}</td></tr><tr><th>返る物</th><td>${f[2]}${src(f[6])}</td></tr><tr><th>試した</th><td><code>${f[3]}</code><br>→ <code>${f[4]}</code></td></tr></table></div><div class="row"><button id="zcut" aria-pressed="${cut}">元の英語を見せる</button></div>
<p>${cut?"渡す物は<b>カッコの中</b>、返る物は<b>return の近く</b>から取りました。ほかの長い文は、まだ読んでいません。":"英語のページは長いのに、カードに要るのは2か所だけです。どこから取ったのか、ボタンで見てみましょう。"}</p>
<p><b>逆にたどると、進め方はこうです。</b></p><ol><li>自分のコードで使う。合格条件はここまでです。</li><li>その前に、公式の例を写して動かす。</li><li>その前に、カードの「渡す物」「返る物」を埋める。</li><li>その前に、公式でその関数のページを開く。</li><li>その前に、<b>もう使ったことのある関数</b>を1つ選ぶ。ここが出発点です。</li></ol>
<p><b>軽く始めるなら:</b> 今日は ${link("3/library/functions.html","組み込み関数の一覧")} を開いて、知っている名前を3つ見つけるだけで大丈夫です。英語は1文も読まなくてかまいません。</p>`;
    e.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { k = +b.dataset.k; draw(`[data-k="${k}"]`) }); $("#zcut").onclick = () => { cut = !cut; draw("#zcut") }; if (foc) $(foc).focus() };
  draw() };

HELP.py37 = e => { const s = (...on) => `<p class="hash" lang="en">${["Return"," a ","new"," sorted list from the items in ","iterable","."].map(w=>on.includes(w)?`<b style="background:var(--gold);color:#1d2433;border-radius:4px;padding:0 4px">${w}</b>`:w).join("")}</p>`;
  quiz(e, byId("py3"), [
  [s("Return")+"<p>光った言葉は、何を教えている？</p>",["返ってくる物","家に帰る時間"],0,"Return は「返す」。この後ろを読めば、<b>戻り値</b>がわかります。","関数は、仕事が終わると何をくれますか？"],
  [s("Return","new")+"<p>new があると、元のリストはどうなる？</p>",["書きかわる","そのまま残る"],1,"「新しい」リストを作って返すので、元の物は変わりません。","新しく作るなら、元の物をさわる必要はあるでしょうか？"],
  [s("Return","new","iterable")+"<p>iterable に当てはまるのは？</p>",["[3, 1, 2]","5"],0,"iterable は「1つずつ取り出せる物」。リストは取り出せますが、数の5は取り出せません。","かごから果物を1つずつ出すように、取り出せるのはどちら？"]],
  ["「この森の言葉は、3つだけ知っていればいい」","月のない夜。知らない言葉の木が、どこまでも並んでいる。"],
  ["3本の木に、灯りがついた。道が見える。","「ほう。もう1行、読めておるではないか」","「<b>取り出せる物の中身から、並べ替えた新しいリストを返す</b>」。英語の1行が、まるごと読めました。同じ3語は、ほかの関数のページでも待っています。"]) };
}
