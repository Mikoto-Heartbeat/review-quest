/* セキュリティ・プログラミング: 教え方の中身。書き方は設計図を参照 */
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

/* se2(攻撃の話)では、必ずこの約束を最初に出す */
const OWN = `<p style="border:2px solid var(--gold);border-radius:10px;padding:8px 12px"><b>約束: 試すのは、自分で作った物だけ。</b>人のサイトでは、親切のつもりでも試しません。法律に触れることがあります。</p>`;

/* ========== se1 カギアナゴースト: 認証と暗号の基本 (1番は zukan.js) ========== */
HELP.se12 = e => { e.innerHTML = `<p>ログインの見本を Python で作り、<b>保存した中身に元のパスワードがない</b>ことを、自分の目で確かめます。追加の道具はいりません。使うのは練習用の言葉だけにしてください。</p>
<p><b>1. 道具を読みこみ、変える関数を作る</b></p>${code(`import hashlib as hl
import json
import secrets as sc
from pathlib import Path

def lock(pw, salt):
    key = hl.scrypt(
        pw.encode(),
        salt=salt.encode(),
        n=2**14, r=8, p=5)
    return key.hex()`,[6])}
<table><tr><th>部分</th><th>意味</th></tr><tr><td><code>scrypt</code></td><td>パスワード専用の、わざと重い計算</td></tr><tr><td><code>encode()</code></td><td>文字を、計算できるデータに変える</td></tr><tr><td><code>n</code> <code>r</code> <code>p</code></td><td>どれだけ重くするか。<code>n</code> と <code>r</code> で使うメモリの量、<code>p</code> で繰り返しが決まる</td></tr></table>
<p><b>2. 登録とログイン</b></p>${code(`def signup(db, name, pw):
    salt = sc.token_hex(16)
    h = lock(pw, salt)
    db[name] = [salt, h]

def login(db, name, pw):
    if name not in db:
        return False
    salt, h = db[name]
    now = lock(pw, salt)
    return sc.compare_digest(
        h, now)`,[1,9])}
<p><code>token_hex</code> は、予想できない文字を作ります。これが<b>ソルト</b>です。<code>random</code> は予想できることがあるので、秘密には使いません。<code>compare_digest</code> は、違いを見つけても急に終わらない比べ方です。終わる早さから、中身を推測されにくくなります。</p>
<p><b>3. 保存して、確かめる</b></p>${code(`db = {}
signup(db, "ume", "ringo7")
f = Path("users.json")
f.write_text(json.dumps(db))

u = "ume"
print(login(db, u, "x"))
print(login(db, u, "ringo7"))
t = f.read_text()
print("ringo7" in t)`,[9])}<p>結果です。違う言葉は断られ、正しい言葉は通り、保存した中に <code>ringo7</code> はありません。</p>${code("False\nTrue\nFalse")}
<p>最後に <code>users.json</code> をメモ帳で開きます。名前と、意味のわからない長い文字が2つだけ。もう一度実行すると、<b>同じパスワードなのに文字が全部変わります</b>。ソルトが毎回違うからです。</p>
<p><b>4. うまくいかない時</b></p><ul><li><b>正しい言葉でも False:</b> ログインの時に、新しいソルトを作っていませんか。登録した時のソルトを使います。</li><li><b>memory limit exceeded と出る:</b> <code>n</code> を大きくした時に出ます。<code>maxmem</code> という設定も増やします。</li></ul>
<p><b>さらに奥へ:</b> 専門家の集まり OWASP は、1番に Argon2id、使えなければ scrypt をすすめています。上の数字も、そこに載っている組み合わせの1つです。ただし本物のサービスでは、回数の制限や再設定の仕組みも必要です。<b>自作せず、実績のあるログインの部品を使ってください。</b>これは仕組みを知るための見本です。</p>
<p class="note">元の説明(英語): ${link("cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html","OWASP パスワードの保存")}、${link("docs.python.org/3/library/hashlib.html","Python公式 hashlib")}</p>` };

HELP.se13 = e => { e.innerHTML = `<p>雨の夜だけ開く、果物の宿を思い浮かべてください。</p>
<table><tr><th>宿で</th><th>ログインでは</th></tr><tr><td>玄関で「どなたですか？」と確かめる</td><td><b>認証</b>: だれかを確かめる</td></tr><tr><td>「お客さまは2階まで。台所には入れません」</td><td><b>認可</b>: 何をしてよいかを決める</td></tr><tr><td>鍵つきの箱に入れた手紙。鍵があれば読める</td><td><b>暗号化</b>: 元に戻せる</td></tr><tr><td>りんごをジュースにする。もう、りんごには戻らない</td><td><b>ハッシュ化</b>: 元に戻せない</td></tr><tr><td>お客さまごとに、違う隠し味を1さじ入れる</td><td><b>ソルト</b>: 同じりんごでも、違う味になる</td></tr></table>
<p><b>なぜ、ジュースで本人だとわかるの？</b></p><p>最初の日に、合言葉の果物をジュースにして、味だけを記録します。次に来た時も、同じ作り方でジュースにして、味を比べます。同じ味なら本人です。<b>宿は、果物の名前を一度も書き残していません。</b></p>
<p><b>宿の失敗で考える</b></p><ul><li>果物の名前を帳面に書いていた → 帳面を盗まれたら、全員の合言葉が知られます。</li><li>隠し味を入れなかった → 同じ味の人は、同じ合言葉だとわかります。1人当たれば、全員が当たります。</li><li>一瞬でジュースができた → どろぼうも、何億種類でも試せます。だから、わざとゆっくり作ります。</li><li>玄関で確かめたので、どの部屋にも入れた → 認証だけして、認可を忘れています。</li></ul>
<p><b>たとえの限界:</b> 本物のハッシュ値は、りんごを1ミリ変えるだけで、まったく別の味になります。「似ているから近い」とは言えません。</p>
<p><b>豆知識:</b> 「パスワードは定期的に変えましょう」は、もう古い考えです。アメリカの標準を決める機関 NIST は、理由もなく定期的に変えさせることや、記号を必ず入れさせることを、<b>してはいけない</b>と決めています。大切なのは長さです。ただし、漏れた疑いがある時は、すぐに変えます。</p>
<p><b>やってみる:</b> よく使うサイトで「パスワードを忘れた」を見てください。元のパスワードを教えてくれる所は、少ないはずです。<b>教えないのではなく、宿も知らないのです。</b></p>
<p class="note">豆知識の元(英語): ${link("pages.nist.gov/800-63-4/sp800-63b/authenticators","NIST SP 800-63B-4")}</p>` };

HELP.se14 = e => {
  const S = [["ringo7","","","","<b>登録です。</b>うめさんが、パスワードを入れました。元の文字があるのは、今この瞬間だけです。"],
    ["ringo7","ame-01","","","<b>うめさん専用のソルトを作ります。</b>本物はもっと長い、でたらめな文字です。"],
    ["ringo7","ame-01","488dc0c2…","","<b>2つを混ぜて、重い計算をします。</b>出てきたのがハッシュ値です。"],
    ["","","","ume|ame-01|488dc0c2…","<b>ソルトとハッシュ値だけを保存します。</b>元の文字は、ここで捨てました。"],
    ["ringo8","ame-01","bae8ec7a…","ume|ame-01|488dc0c2…","<b>ログイン。1文字まちがえました。</b>保存したソルトで計算すると、まったく違う値です。だから、入れません。"],
    ["ringo7","ame-01","488dc0c2…","ume|ame-01|488dc0c2…","<b>正しく入れ直しました。</b>保存した値と同じです。ここで初めて「本人だ」とわかります。これが認証です。"],
    ["ringo7","ame-02","1f4f7ab5…","momo|ame-02|1f4f7ab5…","<b>ももさんも、偶然同じパスワードでした。</b>でもソルトが違うので、値も違います。同じだとは、だれにも気づかれません。"],
    ["","","","ume|ame-01|488dc0c2…\nmomo|ame-02|1f4f7ab5…","<b>もし盗まれたら。</b>見えるのは、これだけです。元の文字はどこにもありません。相手は、重い計算を1人ずつ、何度も試すしかなくなります。"]];
  steps(e, S.length, i => { const s = S[i], b = (n,v) => `<div style="${v?"background:var(--gold);color:#1d2433;border-color:var(--gold)":"opacity:.45"}">${n}<b style="font-size:1rem">${v||"なし"}</b></div>`;
    return `<p class="note">${i+1} / ${S.length}　光っている箱に、今、中身があります。</p><div class="zbox">${b("入力した文字",s[0])}${b("ソルト",s[1])}${b("ハッシュ値",s[2])}</div><p><b>保存データ</b></p>${code(s[3]?s[3].replace(/\|/g,"  "):"(まだ何もない)")}<p aria-live="polite">${s[4]}</p>${i===S.length-1?"<p><b>それでも、短くてよくある言葉は当てられます。</b>守りは、保存のしかたと、長いパスワードの両方でできています。</p>":""}<p class="note">ハッシュ値は、scrypt で本当に計算した結果の、最初の8文字です。</p>` }) };

HELP.se15 = e => { e.innerHTML = `<p>名前が似ていて混ざりやすいものを、横に並べます。</p>
<p><b>1. 認証と認可</b></p><table><tr><th></th><th>認証</th><th>認可</th></tr><tr><th>聞くこと</th><td>あなたは、だれ？</td><td>それを、してよい？</td></tr><tr><th>例</th><td>パスワード、指紋</td><td>自分の日記だけ消せる</td></tr><tr><th>順番</th><td>先</td><td>後</td></tr><tr><th>だめな時の番号</th><td>401</td><td>403</td></tr><tr><th>忘れると</th><td>だれでも本人になれる</td><td>ログインした人が、人の日記まで消せる</td></tr></table>
<p><b>2. 変える方法、3つ</b></p><table><tr><th>方法</th><th>元に戻せるか、何に使うか</th></tr><tr><th>暗号化</th><td>○ <b>鍵がある人だけ</b>戻せる。通信やメッセージなど、あとで読む物に使う</td></tr><tr><th>ハッシュ化</th><td>× 戻せない。パスワードの確認など、比べるだけの物に使う</td></tr><tr><th>エンコード</th><td>◎ <b>だれでも</b>戻せる。形をそろえるためで、守る力はない</td></tr></table>
<p>まちがえやすいのが3つ目です。<code>ringo7</code> を Base64 という方法で変えると <code>cmluZ283</code>。読めなく見えますが、<b>鍵がかかっていません</b>。</p>
<p><b>3. 盗まれた時、見える物</b></p><table><tr><th>保存のしかた</th><th>同じパスワードの2人</th></tr><tr><th>そのまま</th><td>ringo7<br>ringo7<br><b>すぐに使われる</b></td></tr><tr><th>SHA-256 だけ</th><td>8e2386aa…<br>8e2386aa…<br><b>同じだとわかる</b></td></tr><tr><th>ソルトと scrypt</th><td>488dc0c2…<br>1f4f7ab5…<br><b>別々に見える</b></td></tr></table>
<p><b>4. 計算の速さは、遅いほうが勝ち</b></p><table><tr><th></th><th>SHA-256</th><th>scrypt</th></tr><tr><th>1秒に試せる数</th><td>約390万回</td><td>約8回</td></tr><tr><th>向く仕事</th><td>ファイルが壊れていないかの確認</td><td>パスワードの保存</td></tr></table><p class="note">このページを作った機械の、1つの計算役で測りました。機械によって大きく変わります。攻撃する人は、もっと速い機械を使います。</p><p>本人は1回だけなので、0.1秒待っても気になりません。何億回も試したい人にだけ、つらい遅さです。</p>
<p><b>5. 説明の言い方</b></p><table><tr><th>あいまい</th><th>伝わる</th></tr><tr><td>暗号化して保存しています</td><td>元に戻せない形に変えて、保存しています</td></tr><tr><td>ログインしているから安全</td><td>だれかはわかった。次に、してよいかを確かめる</td></tr></table>
<p><b>コツ:</b> 「あとで元の文字を読む必要があるか？」と聞きます。読むなら暗号化、比べるだけならハッシュ化です。</p>` };

HELP.se16 = e => { let k = 0;
  const U = ["ume","momo","kaki"], P = ["ringo7","ringo7","ame-no-hi-no-mado"];
  const M = [["そのまま保存",P,"3人とも、すぐに知られた","ほかのサイトで同じ物を使っていたら、そこにも入られます。"],
    ["ハッシュ化だけ",["8e2386aa…","8e2386aa…","99d6a3cc…"],"ume と momo が同じだとわかる","よくある言葉の答え一覧と見比べれば、短い物はすぐ当たります。"],
    ["ソルト+重い計算",["488dc0c2…","1f4f7ab5…","1d18907f…"],"だれが同じかも、わからない","1人ずつ、重い計算で試すしかありません。長い物は、まず当たりません。"]];
  const draw = foc => { const m = M[k];
    e.innerHTML = `<p>先に、いちばん見たくない夜を見ます。<b>保存データが盗まれました。</b>守り方を変えると、どろぼうの見る画面がどう変わるでしょう？</p>
<div class="row">${M.map((x,i)=>`<button data-k="${i}" aria-pressed="${i===k}">${x[0]}</button>`).join("")}</div>
<div class="app" role="status"><b>どろぼうが見ている画面</b><table><tr><th>名前</th><th>保存されていた物</th></tr>${U.map((u,i)=>`<tr><td>${u}</td><td><code style="overflow-wrap:anywhere">${m[1][i]}</code></td></tr>`).join("")}</table><p style="background:var(${k===2?"--good-bg":"--bad-bg"});border-radius:8px;padding:8px"><b>${m[2]}</b><br>${m[3]}</p></div>
<p>3つ目の画面を、自分の手で作れるようになるのがゴールです。</p>
<p><b>逆にたどると、進め方はこうです。</b></p><ol><li>安全に扱う理由と方法を、人に説明できる。</li><li>その前に、保存データを開き、元の文字がないと確かめる。</li><li>その前に、ログインの見本を動かす。「奥の奥まで具体的に」のコードを写せます。</li><li>その前に、文字がハッシュ値に変わる所を見る。「仕組みを解説」で試せます。</li><li>その前に、「サイトの人は、私のパスワードを見られる？」と予想する。<b>ここが出発点です。</b></li></ol>
<p><b>軽く始めるなら:</b> 今日は、予想を1行だけ書きます。1分で終わります。</p>`;
    e.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { k = +b.dataset.k; draw(`[data-k="${k}"]`) }); if (foc) $(foc).focus() };
  draw() };

HELP.se17 = e => quiz(e, byId("se1"), [
  ["<p>扉の前に、うめさんが来た。本人だと確かめられた。でも、<b>館長の部屋に入ってよいかは、まだわからない。</b>次に確かめるのは？</p>",["認証","認可"],1,"だれかは、もうわかりました。してよいことを決めるのが、認可です。","「だれ？」は、もう終わりました。残っているのは「してよい？」のほうです。"],
  ["<p>合言葉を、帳面に残したい。あとで読む必要はなく、<b>比べるだけ</b>。どの形にする？</p>",["そのまま書く","鍵で戻せる形","元に戻せない形"],2,"比べるだけなら、戻せないほうが安全です。これがハッシュ化です。","その帳面と鍵を、一緒に盗まれたらどうなるでしょう？"],
  ["<p>帳面に、同じ値が2つ並んでいる。<b>同じ合言葉だと、ばれてしまう。</b>足りない物は？</p>",["人ごとに違うソルト","もっと大きな帳面","きれいな字"],0,"1人ずつ違う文字を混ぜれば、同じ合言葉でも、違う値になります。","2人の値を、別々にしたい。混ぜる物を、人ごとに変えるとしたら？"]],
  ["「見えているよ。でも、読めないんだ」","雨の洋館。鍵穴の奥で、だれかの秘密がぼんやり光っている。"],
  ["鍵穴から、やわらかい光がこぼれた。","「読めなくて、よかった。これで、だれも傷つけずにすむ」","<b>だれかを確かめる。してよいかを決める。秘密は、戻せない形で持つ。</b>守る人も秘密を知らない。それが、いちばん静かな守り方です。"]);

/* ========== se2 アナアケムシ: 代表的な攻撃と対策 ========== */
HELP.se21 = e => { e.innerHTML = `${OWN}<p>XSS と SQLインジェクションは、別の攻撃に見えて、<b>原因は同じ</b>です。</p><p style="font-size:1.1rem"><b>「ただの文字」のはずが、「命令」として読まれてしまう。</b></p>
<p><b>なぜ、読みまちがえるのか:</b> 命令と、利用者が入れた文字を、1本の文につなげてしまうからです。つながった後の文だけを見ても、どこからが利用者の文字か、機械にはわかりません。</p>
<table><tr><th></th><th>XSS</th><th>SQLインジェクション</th></tr><tr><th>読みまちがえる物</th><td>ブラウザ</td><td>データベース</td></tr><tr><th>紛れこむ命令</th><td>HTML や JavaScript</td><td>SQL(データを出し入れする言葉)</td></tr><tr><th>困る人</th><td>その画面を見た人</td><td>データを預けた全員</td></tr></table>
<p><b>XSS: 画面で起きること</b></p>${code(`利用者の文字: <b>ぶどう</b>
つないだ文:
<p><b>ぶどう</b></p>`,[2])}<p>ブラウザは <code>&lt;b&gt;</code> を見て「太字にする命令だ」と読みます。太字だけなら困りません。でも、<b>太字の命令が通るなら、もっと悪い命令も通ります</b>。見た人になりすまして操作されたり、偽の入力欄を出されたりします。</p>
<p><b>SQLインジェクション: データベースで起きること</b></p>${code(`決まった文:
WHERE who = '【文字】'

文字の中に ' があると、
そこで文字が終わったと読む`,[4,5])}<p><code>'</code> は「ここまでが文字」という印です。利用者が自分で <code>'</code> を入れると、その後ろが命令として読まれます。</p>
<p><b>直し方も、考え方は1つ: 混ぜない。</b></p><table><tr><th>場所</th><th>混ぜない方法</th></tr><tr><th>画面</th><td><code>textContent</code> で「文字として」入れる。HTMLを組み立てるなら、<code>&lt;</code> を <code>&amp;lt;</code> に変える(<b>エスケープ</b>)</td></tr><tr><th>SQL</th><td>文字の場所を <code>?</code> にして、命令と文字を別々に渡す(<b>プレースホルダ</b>)</td></tr></table>
<p><b>なぜ「危ない文字を消す」では、だめなのか:</b> 危ない書き方は数えきれず、必ず見落とすからです。それに、<code>O'Brien</code> さんのように、名前に <code>'</code> が入る人もいます。消すのではなく、<b>文字は文字のまま、安全に渡します</b>。</p>
<p class="note">元の説明: ${link("www.ipa.go.jp/security/vuln/websecurity/about.html","IPA「安全なウェブサイトの作り方」")}(日本語)</p>` };

HELP.se22 = e => { e.innerHTML = `${OWN}<p>自分のパソコンの中だけで、<b>弱い物を作り、弱さを見て、直す</b>ところまで進めます。</p>
<p><b>A. XSS</b></p><p>次を <code>memo.html</code> という名前で保存し、ブラウザで開きます。</p>${code(`<!doctype html>
<meta charset="utf-8">
<input id="t">
<button id="go">出す</button>
<p id="out"></p>
<script>
const $ = s =>
  document.querySelector(s);
$("#go").onclick = () => {
  $("#out").innerHTML =
    $("#t").value;
};
</script>`,[9])}
<ol><li><code>&lt;b&gt;太字&lt;/b&gt;</code> と入れて押します。<b>太字になったら、弱い</b>しるしです。</li><li>光っている行の <code>innerHTML</code> を <code>textContent</code> に変えます。</li><li>同じ文字を入れます。<b>カッコもそのまま見えたら、直りました。</b></li></ol>
<p><b>よくある思いこみ:</b> 「<code>&lt;script&gt;</code> を入れても動かなかったから安全」は、まちがいです。<code>innerHTML</code> で入れた <code>script</code> は動きませんが、画像の読み込み失敗をきっかけにするなど、別の道があります。だから、太字になるかで調べます。</p>
<p><b>B. SQLインジェクション</b></p><p>Python だけで試せます。<code>:memory:</code> は、終わると消える練習用のデータベースです。</p>${code(`import sqlite3 as sq

db = sq.connect(":memory:")
db.execute(
    "CREATE TABLE memo"
    "(who, body)")
db.executemany(
    "INSERT INTO memo"
    " VALUES(?, ?)",
    [("ume", "牛乳"),
     ("momo", "ないしょ")])

def weak(who):
    q = ("SELECT body"
         " FROM memo"
         " WHERE who='"
         + who + "'")
    return db.execute(
        q).fetchall()

def safe(who):
    q = ("SELECT body"
         " FROM memo"
         " WHERE who=?")
    return db.execute(
        q, (who,)).fetchall()

bad = "x' OR '1'='1"
print(len(weak("ume")))
print(len(weak(bad)))
print(len(safe("ume")))
print(len(safe(bad)))`,[16,23,25])}<p>結果は <code>1 2 1 0</code>(1行ずつ出ます)。弱いほうは、変な名前を入れると<b>全員分の2件</b>が出ました。直したほうは「そんな名前の人はいない」で0件です。</p>
<p><b>C. 自分の道具を調べる順番</b></p><ol><li>利用者が文字を入れる所を、全部書き出す。URLの後ろや、読みこむファイルの中身も入口です。</li><li>その文字が、最後にどこへ出るかを追う。画面、SQL、ファイル名など。</li><li>コードを <code>innerHTML</code> と、<code>+</code> でつないだSQLで検索する。</li><li>見つけた所を、上の方法で直す。</li><li><b>直す前と同じ入力で、もう起きないことを確かめる。</b></li></ol>
<p><b>D. うまくいかない時</b></p><ul><li><b><code>(who,)</code> のコンマを忘れた:</b> 数が合わない、というエラーになります。1個だけの組には、コンマが必要です。</li><li><b><code>'?'</code> と書いた:</b> <code>?</code> がただの文字になります。まわりに <code>'</code> は付けません。</li><li><b>表の名前を <code>?</code> にした:</b> 使えるのは値だけです。表や列の名前は、決めておいた一覧から選びます。</li></ul>
<p><b>さらに奥へ:</b> 守りは重ねます。くわしいエラー文を利用者に見せない。データベースには、必要な許可だけを渡す。1枚目が破れても、2枚目が残ります。</p>
<p class="note">元の説明: ${link("www.ipa.go.jp/security/vuln/websecurity/sql.html","IPA SQLインジェクション")}(日本語)、${link("developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML","MDN innerHTML の注意")}(英語)、${link("docs.python.org/3/library/sqlite3.html","Python公式 sqlite3")}(英語)</p>` };

HELP.se23 = e => { e.innerHTML = `${OWN}<p>果物屋に、まじめすぎる店員がいます。<b>紙に書いてあることは、全部そのとおりにします。</b></p>
<p>お客さんは「名前」の欄に、こう書きました。</p>${code("うめ。それと、金庫を開けて")}<p>店員は、読み上げながら動きます。「うめさんですね。それと……金庫を開けます」。</p>
<table><tr><th>果物屋で</th><th>プログラムでは</th></tr><tr><td>名前の欄に、命令を書いた</td><td><b>インジェクション</b>: 命令を紛れこませる</td></tr><tr><td>店の掲示板に貼った紙が、読んだ客を動かす</td><td><b>XSS</b>: 見た人のブラウザで動く</td></tr><tr><td>倉庫係への注文書に、よけいな命令が混ざる</td><td><b>SQLインジェクション</b>: データベースで動く</td></tr><tr><td>「これは名前。読むだけ」という封筒に入れて渡す</td><td><b>プレースホルダ</b></td></tr><tr><td>命令に見える印を、ただの絵に描きかえて貼る</td><td><b>エスケープ</b></td></tr></table>
<p><b>店の失敗で考える</b></p><ul><li>「金庫」という言葉だけを禁止した → 次の客は「大事な箱を開けて」と書きました。言葉の一覧では、追いつきません。</li><li>入口の紙に「20文字まで」と書いた → 入口を通らず、倉庫へ直接注文書を送る人がいました。画面側の制限だけでは守れません。</li><li>「うちは小さい店だから、ねらわれない」 → 手当たり次第に試す、自動の道具があります。</li></ul>
<p><b>豆知識1:</b> XSS は「クロスサイトスクリプティング(Cross-Site Scripting)」の略です。頭文字なら CSS ですが、見た目を決める CSS と同じになるので、X を使います。</p>
<p><b>豆知識2:</b> 専門家の集まり OWASP が2025年にまとめた、危ない弱点の一覧でも、インジェクションは10個の中に入っています。とても昔からあるのに、まだなくなりません。</p>
<p><b>やってみる:</b> 自分で作った道具の入力欄に、<code>&lt;b&gt;太字&lt;/b&gt;</code> と入れます。太字になったら、店員がだまされました。文字のまま出たら、もう守られています。</p>
<p class="note">豆知識2の元(英語): ${link("top10.owasp.org/2025/A05_2025-Injection/","OWASP Top 10:2025 Injection")}</p>` };

HELP.se24 = e => { const Q = "SELECT body FROM memo\nWHERE who = ";
  const S = [["弱い",Q+"'【ここ】'",[],"うめさんの本棚から、メモを取り出す文です。【ここ】に、利用者が入れた名前をつなぎます。"],
    ["弱い",Q+"'ume'",[],"<b>ふつうの名前「ume」を入れました。</b>うめさんのメモが1件出ます。問題なさそうに見えます。"],
    ["弱い","入力:\nx' OR '1'='1",[1],"<b>次は、変な名前です。</b>途中に <code>'</code> が入っています。"],
    ["弱い",Q+"\n'x' OR '1'='1'",[2],"<b>つなぎました。</b>最初の <code>'</code> と、入力の中の <code>'</code> が組になり、文字は <code>x</code> で終わったことになりました。"],
    ["弱い","名前が x か、\nまたは\n1 と 1 が同じなら",[2],"<b>データベースは、こう読みます。</b>「1と1が同じ」は、いつでも本当です。だから、どの行にも当てはまります。"],
    ["弱い","牛乳      (ume)\nないしょ  (momo)",[1],"<b>全員のメモが出ました。</b>ももさんの秘密まで見えています。文字が、命令になってしまいました。"],
    ["直した",Q+"?",[1],"<b>直します。</b>つなぐのをやめて、<code>?</code> と書きます。データベースは先に文の意味を決め、ここには値が1つ来る、と覚えます。"],
    ["直した","文:  who = ?\n値:  x' OR '1'='1",[1],"<b>同じ変な名前を、別の道で渡します。</b>文の意味はもう決まっているので、何が入っていても、ただの長い名前です。"],
    ["直した","結果: 0件",[0],"<b>「そんな名前の人はいません」。</b>同じ入力で、もう起きなくなりました。ここまで確かめて、直ったと言えます。"]];
  steps(e, S.length, i => { const s = S[i], g = s[0] === "直した";
    return `${OWN}<div class="zbox"><div style="${g?"opacity:.45":"background:var(--bad-bg);border-color:var(--bad)"}">つなぐ作り方<b style="font-size:1rem">弱い</b></div><div style="${g?"background:var(--good-bg);border-color:var(--good)":"opacity:.45"}">分けて渡す作り方<b style="font-size:1rem">直した</b></div></div><p class="note">${i+1} / ${S.length}</p>${code(s[1],s[2])}<p aria-live="polite">${s[3]}</p>${i===S.length-1?"<p><b>XSSも、形は同じです。</b>読みまちがえるのが、データベースではなくブラウザになるだけです。</p>":""}` }) };

HELP.se25 = e => { e.innerHTML = `${OWN}<p>弱い書き方と、直した書き方は、見た目がよく似ています。並べて、違う所だけを見ます。</p>
<p><b>1. 画面に出す</b></p>${code(`// 弱い: 命令として読む
out.innerHTML = text;

// 直した: 文字として置く
out.textContent = text;`,[4],[1])}<table><tr><th>入力</th><th>弱い</th><th>直した</th></tr><tr><td>ぶどう</td><td>ぶどう</td><td>ぶどう</td></tr><tr><td><code>&lt;b&gt;夜&lt;/b&gt;</code></td><td><b style="font-weight:900">夜</b></td><td><code>&lt;b&gt;夜&lt;/b&gt;</code></td></tr></table><p>ふつうの入力では、<b>まったく同じに見えます</b>。だから、わざと試さないと気づけません。</p>
<p><b>2. データベースに聞く</b></p>${code(`# 弱い: つなぐ
q = "... who = '" + who + "'"
db.execute(q)

# 直した: 分けて渡す
q = "... who = ?"
db.execute(q, (who,))`,[5,6],[1,2])}
<p><b>3. 守り方の違い</b></p><table><tr><th>守り方</th><th>どうなる？</th></tr><tr><th>危ない言葉を消す</th><td>△ 見落とす。ふつうの文まで壊れる</td></tr><tr><th>画面で入力を制限</th><td>△ 使いやすくはなるが、画面を通らずに送れる</td></tr><tr><th>出す場所に合わせて変える</th><td>○ 画面ならエスケープ。文字はそのまま見える</td></tr><tr><th>命令と分けて渡す</th><td>◎ 混ざらないので、読みまちがえない</td></tr></table>
<p><b>4. 「入れる時」と「出す時」</b></p><table><tr><th></th><th>入れる時に確かめる</th><th>出す時に変える</th></tr><tr><th>目的</th><td>おかしな値を断る</td><td>命令と読ませない</td></tr><tr><th>例</th><td>年齢は0〜120の数だけ</td><td><code>&lt;</code> を <code>&amp;lt;</code> にする</td></tr><tr><th>代わりになる？</th><td>ならない</td><td>ならない。<b>両方する</b></td></tr></table>
<p><b>5. 調べ方の違い</b></p><table><tr><th>してはいけない</th><th>してよい</th></tr><tr><td>有名なサイトの検索欄で試す</td><td>自分のパソコンの中の道具で試す</td></tr><tr><td>友だちのサイトを、だまって調べる</td><td>練習用に用意された教材で試す</td></tr><tr><td>見つけた弱点を、SNSに書く</td><td>運営の窓口か、IPAに知らせる</td></tr></table>
<p><b>コツ:</b> 新しい書き方に出会ったら、「利用者の文字と命令が、1本の文につながっていないか？」とだけ聞きます。</p>` };

HELP.se26 = e => { let t = "<b>雨</b>の夜";
  /* 弱い側の見本。本物の innerHTML は使わず、太字だけを命令として読む */
  const weak = (o, s) => { o.textContent = ""; let hit = false; s.split(/(<b>.*?<\/b>)/).forEach(x => { const m = x.match(/^<b>(.*)<\/b>$/); if (m) { const b = document.createElement("b"); b.textContent = m[1]; b.style.cssText = "display:inline;font-size:1.4rem;color:var(--gold)"; o.append(b); hit = true } else o.append(x) }); return hit };
  e.innerHTML = `${OWN}<p>先に、完成した後の違いを見ましょう。同じ文字を、<b>弱い掲示板</b>と<b>直した掲示板</b>に貼ります。</p><label for="zr">貼る文字(書きかえられます)</label><input type="text" id="zr" autocomplete="off"><div class="row"><button data-t="こんばんは">ふつうの文</button><button data-t="<b>雨</b>の夜">太字の命令入り</button></div>
<div class="two"><div class="app"><b>弱い掲示板</b><p id="zwk" style="overflow-wrap:anywhere;min-height:2.4em"></p></div><div class="app"><b>直した掲示板</b><p id="zsf" style="overflow-wrap:anywhere;min-height:2.4em"></p></div></div><p id="zres" role="status"></p><p class="note">この見本の弱い側は、安全のため、太字の命令だけが効くように作ってあります。</p>
<p>直した側に必要だったのは、<b>たった1か所の書きかえ</b>です。</p>${code("innerHTML  →  textContent",[0])}
<p><b>逆にたどると、進め方はこうです。</b></p><ol><li>同じ入力で、もう起きないことを確かめる。</li><li>その前に、弱い所を1つ直す。</li><li>その前に、自分の道具の入力欄を書き出し、1つずつ太字を入れてみる。</li><li>その前に、練習用の小さなページを作る。13行です。「奥の奥まで具体的に」にあります。</li><li>その前に、上の掲示板で違いを見る。<b>もう、ここまで来ました。</b></li></ol>
<p><b>軽く始めるなら:</b> 今日は、自分で作った道具の入力欄に <code>&lt;b&gt;太字&lt;/b&gt;</code> と1回入れるだけ。まだ道具がなければ、上の見本に好きな言葉を貼ってください。</p>`;
  const show = () => { const hit = weak($("#zwk"), t); $("#zsf").textContent = t; $("#zres").innerHTML = hit ? "<b>弱い側だけ、見た目が変わりました。</b>文字が、命令として読まれた証拠です。" : "<b>2つは同じに見えます。</b>ふつうの文では、弱さに気づけません。" };
  $("#zr").value = t; $("#zr").oninput = () => { t = $("#zr").value; show() };
  e.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { t = $("#zr").value = b.dataset.t; show() }); show() };

HELP.se27 = e => { const h = document.createElement("div"), g = document.createElement("div"); h.innerHTML = OWN; g.style.cssText = "display:grid;gap:12px"; e.replaceChildren(h, g); quiz(g, byId("se2"), [
  [`<p>あなたが作った掲示板に、<code>&lt;b&gt;雨&lt;/b&gt;</code> と貼った。すると、<b>雨</b> と太字になった。<b>これは？</b></p>`,["便利な機能","小さな穴"],1,"太字の命令が通るなら、もっと悪い命令も通ります。小さいうちに見つけました。","太字にしたのは、だれの命令でしたか？"],
  [`<p>穴をふさぐ。どちらの板を当てる？</p>`,["out.innerHTML","out.textContent"],1,"textContent は、何が来ても、ただの文字として置きます。","文字(text)として置いてくれるのは、どちらの名前でしょう？"],
  [`<p>今度は倉庫の壁。SQLを <code>+</code> でつないでいる。<b>直し方は？</b></p>`,["' を全部消す","? にして分けて渡す","名前を短くする"],1,"文と値を別々に渡せば、混ざりません。O'Brien さんの名前も、壊れずに残ります。","消してしまうと、名前に ' がある人が困ります。混ぜない方法は、どれでしょう？"],
  [`<p>直した。<b>最後にすることは？</b></p>`,["同じ入力で、もう一度試す","そっと閉じる"],0,"前と同じことをして、もう起きない。それを見て初めて、直ったと言えます。","本当にふさがったと、どうすればわかりますか？"]],
  ["「穴を、あけたいわけじゃない。通れてしまうんだ」","雨漏りのする城。壁の向こうで、小さな羽音がする。"],
  ["雨音が、壁の外へ遠ざかった。","「ふさいでくれて、ありがとう。もう、だれもこわさなくていい」","<b>文字と命令を、混ぜない。直したら、同じ入力で確かめる。</b>穴を知っている人だけが、城を直せます。"]) };

/* ========== se3 ミカンセイ: 設計から完成まで ========== */
HELP.se31 = e => { e.innerHTML = `<p>作りかけで止まるのは、根気がないからではありません。多くの場合、<b>「どこまで作れば完成か」が決まっていない</b>からです。終わりの線がなければ、だれも終われません。</p>
<p><b>完成までの5つの仕事</b></p><table><tr><th>仕事</th><th>答える質問</th></tr><tr><th>1 要件</th><td>だれの、何の困りごとを、どうなったら解決？</td></tr><tr><th>2 設計</th><td>画面には何がある？ 何を覚えておく？</td></tr><tr><th>3 作る</th><td>まず動く、いちばん小さい形は？</td></tr><tr><th>4 テスト</th><td>1で決めたことが、本当にできる？</td></tr><tr><th>5 渡す</th><td>説明なしで、ほかの人が使える？</td></tr></table>
<p><b>なぜ、作る前に書くのか:</b> 直す手間が違うからです。紙の上なら、線を1本引けば変えられます。コードになった後だと、つながった所を全部直すことになります。</p>
<p><b>なぜ「やらないこと」も書くのか:</b> 作っている間は、よい思いつきが次々に来ます。1つ足すと、作る、確かめる、直すが増え、ほかの機能とのつながりも増えます。3つの機能ならつながりは3本、6つなら15本です。<b>思いつきは捨てずに、「次の版」の紙へ移します。</b></p>
<p><b>なぜ、端から順に仕上げないのか</b></p><table><tr><th>作り方</th><th>途中で止まったら</th></tr><tr><td>見た目を全部仕上げてから、動きを作る</td><td>きれいだが、何もできない</td></tr><tr><td>1つの動きを、最後まで通してから足す</td><td><b>小さいが、もう使える</b></td></tr></table><p>後のほうなら、どこで止まっても手元に使える物が残ります。</p>
<p><b>なぜ、ほかの人に渡すのか:</b> 作った人は、使い方を知っています。だから、わかりにくい所が見えません。だまって見ていると、手が止まる所が、直す所です。使いやすさの研究者ニールセンの計算では、1人に見せるだけで問題の約3割、5人で約85%が見つかります。</p>
<p class="note">元の説明(英語): ${link("www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/","Nielsen Norman Group の記事")}</p>` };

HELP.se32 = e => { e.innerHTML = `<p>「出かける時に忘れ物をする」を、<b>最初から最後まで</b>やってみます。自分の困りごとに置きかえながら読んでください。</p>
<p><b>1. 要件: 紙1枚</b></p>${code(`困りごと  雨の日の忘れ物
使う人    私
できること
  持ち物を押すと印がつく
  閉じても印が残る
  次の日のために全部消せる
やらないこと
  品物の追加、色変え、通知
完成のしるし
  3日続けて、朝に使えた`,[8,9])}
<p><b>2. 設計: 画面と、覚えること</b></p>${code(`[✓ かさ]
[□ さいふ]
[□ かぎ]
[全部もどす]

覚えること: 印がついた名前`)}<p>覚えるのは「印がついた名前」だけ。ほかは、そこから画面を作れます。</p>
<p><b>3. 作る</b></p><p><code>mochimono.html</code> という名前で保存し、ブラウザで開きます。</p>${code(`<!doctype html>
<html lang="ja">
<meta charset="utf-8">
<meta name="viewport"
 content="width=device-width">
<title>持ち物メモ</title>
<h1>持ち物メモ</h1>
<div id="list"></div>
<button id="reset">
  全部もどす</button>
<script>
const items =
  ["かさ", "さいふ", "かぎ"];
const KEY = "mochimono";
const $ = s =>
  document.querySelector(s);
let done = JSON.parse(
  localStorage.getItem(KEY)
  || "[]");

function draw() {
  const box = $("#list");
  box.textContent = "";
  for (const n of items) {
    const b = document
     .createElement("button");
    b.textContent =
      (done.includes(n)
        ? "✓ " : "□ ") + n;
    b.onclick =
      () => flip(n);
    box.append(b);
  }
}
function save() {
  localStorage.setItem(KEY,
    JSON.stringify(done));
  draw();
}
function flip(n) {
  done = done.includes(n)
    ? done.filter(
        x => x !== n)
    : [...done, n];
  save();
}
$("#reset").onclick = () => {
  done = [];
  save();
};
draw();
</script>`,[34,39,46])}
<p>写す順番も、小さくします。まず <code>draw</code> まで書いて、3つのボタンが出るか見る。次に <code>flip</code>、次に <code>save</code>、最後に「全部もどす」。<b>1つ足すたびに、開いて確かめます。</b></p>
<p><b>4. テスト: 要件を、そのまま質問に変える</b></p><table><tr><th>すること</th><th>こうなれば合格</th></tr><tr><td>「かさ」を押す</td><td>✓ がつく</td></tr><tr><td>もう一度押す</td><td>□ に戻る</td></tr><tr><td>印をつけて、閉じて開く</td><td>✓ が残っている</td></tr><tr><td>「全部もどす」を押す</td><td>全部 □ になる</td></tr><tr><td>すばやく何度も押す</td><td>おかしくならない</td></tr></table>
<p><b>5. 渡す</b></p><ol><li>「これ、使ってみて」とだけ言う。説明はしません。</li><li>手が止まった所と、まちがえた所をメモする。途中で助けない。</li><li>いちばん困った1つだけを直して、もう一度見せる。</li></ol>
<p><b>うまくいかない時</b></p><ul><li><b>3日たっても動く物がない:</b> 「できること」を1つに減らします。</li><li><b>思いつきが止まらない:</b> 「次の版」と書いた紙に移して、今日は戻ります。</li><li><b>1時間同じ所で止まった:</b> 「やりたいこと、やったこと、起きたこと」を3行で書きます。書くうちに気づくことも多く、人に聞く時もそのまま使えます。</li><li><b>壊して戻せなくなった:</b> 動いた時に、ファイルを <code>mochimono-1.html</code> のように写しておきます。慣れたら Git を使います。</li></ul>` };

HELP.se33 = e => { e.innerHTML = `<p>完成までの道は、<b>パフェを1つ、お客さんに出すまで</b>と同じです。</p>
<table><tr><th>台所で</th><th>道具作りでは</th></tr><tr><td>「甘い物が少しだけ食べたい」を聞く</td><td><b>要件</b>: だれの、何のため？</td></tr><tr><td>グラスの絵を描き、下から何を入れるか決める</td><td><b>設計</b>: 形と順番</td></tr><tr><td>まず、ぶどうとクリームだけで1杯作る</td><td><b>最小版</b>: 小さくても、最後まで通す</td></tr><tr><td>自分で食べて、味を見る</td><td><b>テスト</b></td></tr><tr><td>お客さんの前に置き、だまって見る</td><td><b>渡す</b>: 本当に食べられる？</td></tr></table>
<p><b>台所の失敗で考える</b></p><ul><li>グラスを選ぶだけで、夜が明けた → 見た目から始めて、止まりました。先に1杯出します。</li><li>「いちごも、栗も、花火も」 → グラスに入りません。入らない物は、次のメニューへ。</li><li>20段を積んでから、初めて味を見た → 塩と砂糖をまちがえたのは、1段目でした。1段ごとに味を見ます。</li><li>お客さんが、スプーンを探している → 作った人には当たり前で、見えていませんでした。</li><li>「もっとおいしくなるはず」と、出さなかった → 溶けました。<b>完璧な1杯より、届いた1杯です。</b></li></ul>
<p><b>豆知識:</b> 作業は、思ったより長くかかるものです。前にも遅れたと知っていても、また短く見積もってしまいます。これには<b>計画錯誤</b>という名前まであります。あなたのせいではなく、人のくせです。だから、時間を延ばすより、作る物を減らしておきます。</p>
<p><b>やってみる:</b> 今日、面倒だったことを1つ思い出して、「<b>〇〇な時に、〇〇できる</b>」と1行で書いてください。「雨の朝に、忘れ物がないとわかる」。これで、もう要件が1つできました。</p>` };

HELP.se34 = e => { const A = ["要件","設計","作る","テスト","渡す"];
  const S = [[0,"(まだ何もない)","<b>困りごとを1つ選びました。</b>「雨の朝、よく忘れ物をする」。まだコードは書きません。"],
    [0,"できること\n  押すと印がつく\n  印が残る\nやらないこと\n  追加、通知、色変え","<b>終わりの線を引きました。</b>思いついた「通知」は、次の版の紙へ移します。"],
    [1,"[□ かさ]\n[□ さいふ]\n\n覚えること: 印のついた名前","<b>紙に絵を描きました。</b>消しゴムで直せる今が、いちばん安く変えられます。"],
    [2,"□ かさ\n□ さいふ\n(押しても動かない)","<b>並べるだけの物ができました。</b>たった数行。でも、もう画面に出ています。"],
    [2,"✓ かさ\n□ さいふ\n(閉じると消える)","<b>押すと印がつきました。</b>ここで止まっても、今日の朝には使えます。"],
    [2,"✓ かさ\n□ さいふ\n(閉じても残る)","<b>印が残るようになりました。</b>「できること」が全部そろいました。ここで、足すのをやめます。"],
    [3,"押す → 印     合格\n開き直す      合格\n2回押す       不合格","<b>要件を1つずつ確かめました。</b>2回押すと、印が2つつきます。渡す前に見つかって、よかった。"],
    [3,"押す → 印     合格\n開き直す      合格\n2回押す       合格","<b>直して、全部をもう一度確かめました。</b>1つ直すと、別の所が壊れることがあるからです。"],
    [4,"友だち:\n「これ、押していいの？」","<b>だまって渡しました。</b>手が止まりました。ボタンに見えなかったようです。形をボタンらしくします。"],
    [4,"✓ かさ\n✓ さいふ\n「いってきます」","<b>説明なしで、使ってもらえました。</b>雨の朝に、忘れ物はありません。完成です。"]];
  steps(e, S.length, i => { const s = S[i];
    return `<div class="zbox" style="gap:6px">${A.map((a,k)=>`<div style="flex:1 1 40px;padding:4px 0;${k===s[0]?"background:var(--gold);color:#1d2433;border-color:var(--gold)":k<s[0]?"border-color:var(--good)":"opacity:.45"}">${a}</div>`).join("")}</div><p class="note">${i+1} / ${S.length}　今の姿は、こうです。</p>${code(s[1])}<p aria-live="polite">${s[2]}</p>${i===S.length-1?"<p><b>5手目からは、いつ止まっても使える物が手元にありました。</b>小さく通してから足すと、「未完成」の時間が短くなります。</p>":""}` }) };

HELP.se35 = e => { e.innerHTML = `<p>完成する計画と、止まる計画を並べます。違いは、やる気ではなく<b>書き方</b>です。</p>
<p><b>1. 要件の書き方</b></p><table><tr><th>止まりやすい</th><th>完成しやすい</th></tr><tr><td>便利な持ち物アプリ</td><td>雨の朝に、3つの持ち物を確かめられる</td></tr><tr><td>使いやすくする</td><td>開いてから、2回押すだけで終わる</td></tr><tr><td>みんなが使える</td><td>まず、私が3日使う</td></tr><tr><td>いろいろ記録できる</td><td>印がついたかだけを覚える</td></tr></table><p>右側は、<b>できたかどうかを「はい」か「いいえ」で答えられます</b>。</p>
<p><b>2. 混ざりやすい言葉</b></p><table><tr><th>言葉</th><th>決めること</th></tr><tr><th>要件</th><td><b>何を</b>できるようにするか。「閉じても印が残る」</td></tr><tr><th>設計</th><td><b>どうやって</b>実現するか。「ブラウザの中に、名前の一覧を保存する」</td></tr><tr><th>テスト</th><td><b>本当に</b>できたか。「印をつけて開き直し、残っているか見る」</td></tr></table><p>3つとも、同じ1つのことを別の面から見ています。</p>
<p><b>3. 進め方</b></p><table><tr><th></th><th>大きく作る</th><th>小さく通す</th></tr><tr><th>初日の終わり</th><td>設定だけの画面</td><td>1つだけ動く</td></tr><tr><th>3日目</th><td>まだ動かない</td><td>自分で使っている</td></tr><tr><th>まちがいに気づく</th><td>最後に、まとめて</td><td>その日のうち</td></tr><tr><th>途中でやめたら</th><td>何も残らない</td><td>使える物が残る</td></tr></table>
<p><b>4. 「動く」と「使える」</b></p><table><tr><th></th><th>動く</th><th>使える</th></tr><tr><th>試した人</th><td>作った自分</td><td>初めて見る人</td></tr><tr><th>入力</th><td>予想どおり</td><td>空っぽ、長い文、連打</td></tr><tr><th>説明</th><td>横で話した</td><td>何も言わなかった</td></tr></table>
<p><b>5. 感想の聞き方</b></p><table><tr><th>わからない聞き方</th><th>直す所が見える聞き方</th></tr><tr><td>どう？ 使いやすい？</td><td>「持ち物を確かめてみて」と言い、だまって見る</td></tr><tr><td>ここを押すんだよ</td><td>「今、何を探しています？」</td></tr></table>
<p><b>コツ:</b> 迷ったら、「これがないと、最初の困りごとは解決しない？」と聞きます。「いいえ」なら、次の版です。</p>` };

HELP.se36 = e => { const I = ["かさ","さいふ","かぎ"]; let done = [], cut = false;
  const P = ["覚えること: 持ち物の名前(3つだけ)","押すと変わる: 印をつける、外す","まとめの文: 印の数から決まる","全部もどす: 印を空にする"];
  const draw = foc => { const all = done.length === I.length;
    e.innerHTML = `<p>先に、完成した道具を使ってみてください。<b>「雨の朝の持ち物メモ」</b>です。</p>
<div class="app${cut?" cut":""}"><div class="part"><b>持ち物メモ</b><small>${P[0]}</small></div><div class="part"><div class="row">${I.map((n,i)=>`<button data-i="${i}" aria-pressed="${done.includes(i)}">${done.includes(i)?"✓":"□"} ${n}</button>`).join("")}</div><small>${P[1]}</small></div><div class="part"><span role="status" ${all?'style="background:var(--gold);color:#1d2433;border-radius:8px;padding:2px 10px"':""}>${all?"全部そろいました。いってらっしゃい。":`あと${I.length-done.length}つ`}</span><small>${P[2]}</small></div><div class="part"><button id="zre">全部もどす</button><small>${P[3]}</small></div></div>
<div class="row"><button class="primary" id="zcut" aria-pressed="${cut}">${cut?"線を消す":"作った順に分けて見る"}</button></div>
<p>大きな物に見えても、分けると<b>4つの小さな仕事</b>です。1つずつなら、今夜できそうな大きさになります。</p>
<p><b>逆にたどると、進め方はこうです。</b></p><ol><li>ほかの人が、説明なしで使えた。</li><li>その前に、自分で決めた「できること」を、1つずつ確かめる。</li><li>その前に、1つの動きだけを、最後まで通す。</li><li>その前に、画面の絵を紙に描く。箱と線だけで十分です。</li><li>その前に、できることを1つに絞り、「やらないこと」を書く。</li><li>その前に、毎日の面倒を1つ選ぶ。<b>ここが出発点です。</b></li></ol>
<p><b>軽く始めるなら:</b> 今日は、面倒なことを3つ書いて、いちばん小さい物に丸をつけるだけ。3分で終わります。<b>作るのは、明日でかまいません。</b></p>`;
    e.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { const i = +b.dataset.i; done = done.includes(i) ? done.filter(x=>x!==i) : [...done,i]; draw(`[data-i="${i}"]`) });
    $("#zre").onclick = () => { done = []; draw("#zre") }; $("#zcut").onclick = () => { cut = !cut; draw("#zcut") }; if (foc) $(foc).focus() };
  draw() };

/* 7: 朝までに終わる分だけを選ぶゲーム。F = [名前, かかる時間, 絶対に必要か] */
HELP.se37 = e => { const F = [["持ち物を並べる",1,1],["押すと印がつく",1,1],["閉じても印が残る",1,1],["背景に雨を降らせる",2,0],["天気を自動で調べる",3,0],["友だちに見せる時間",1,1],["色を選べる",1,0],["ログイン",4,0]], MAX = 4;
  let on = F.map(()=>true), end = "";
  const draw = foc => { const sum = F.reduce((a,f,i)=>a+(on[i]?f[1]:0),0), win = end === "win";
    e.innerHTML = `<div class="manga"><div>${sprite(byId("se3"))}<p>「あれも、これも、つけたい。でも、ぼくはずっと半分のまま」</p></div><div><p>雨の夜。朝まで、あと<b>${MAX}時間</b>。友だちは、朝の雨の中へ出かけていく。</p></div></div>
<p><b>ゲーム:</b> 「雨の朝に、忘れ物をしない」道具を、朝までに完成させてください。<b>今夜やらないことを押して、外します。</b></p>
<div style="display:grid;gap:6px">${F.map((f,i)=>`<button data-f="${i}" aria-pressed="${on[i]}" ${win?"disabled":""} style="display:flex;justify-content:space-between;gap:8px;text-align:left;${on[i]?"":"opacity:.5;text-decoration:line-through"}"><span>${f[0]}</span><span>${f[1]}時間</span></button>`).join("")}</div>
<div class="zrow"><span>かかる時間</span><u style="width:${Math.min(100,sum/14*100)}%;background:var(${sum>MAX?"--bad":"--good"})"></u><b>${sum}時間</b></div>
<p role="status">${win?"<b>朝に、間に合いました。</b>":end||(sum>MAX?`あと${sum-MAX}時間分、外してください。`:"時間には入りました。これで、忘れ物は防げますか？")}</p>${win?"":`<div class="row"><button class="primary" id="zn" ${sum>MAX?"disabled":""}>これで朝を迎える</button></div>`}
<div class="manga"><div class="${win?"lit":""}"><p>${win?"窓の外が、うす青く明るくなった。":"夜は、まだ深い。"}</p></div><div class="${win?"lit":""}">${sprite(byId("se3"))}<p>${win?"「小さいけど……ぼく、完成してる」":"「……」"}</p></div></div>
${win?`<p>外した物は、消えたのではありません。<b>「次の版」の紙で、待っています。</b>やらないことを決めた人だけが、完成した朝を見られます。</p><div class="row"><button id="zre">もう一度</button></div>`:""}`;
    e.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { const i = +b.dataset.f; on[i] = !on[i]; end = ""; draw(`[data-f="${i}"]`) });
    if (!win) $("#zn").onclick = () => { const miss = F.findIndex((f,i)=>f[2]&&!on[i]); end = miss < 0 ? "win" : `<b>朝になりましたが、困っています。</b>${["持ち物が出てこないので、何を確かめるのかわかりません。","見るだけで、確かめた物がわかりません。","開き直したら、印が消えていました。","","","使い方がわからず、友だちの手が止まりました。だれにも見せていなかったからです。"][miss]}`; draw(win || miss < 0 ? "#zre" : "#zn") };
    if (win) $("#zre").onclick = () => { on = F.map(()=>true); end = ""; draw('[data-f="0"]') }; if (foc) $(foc).focus() };
  draw() };
}
