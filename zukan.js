/* 基礎完了の図鑑(AIなし)。
   分野を増やすときは FIELDS に1行、モンスターを増やすときは MON に1つ足す。id は記録の目印なので、あとから変えない。
   教え方の中身を増やすときは help-分野.js で RQZ.HELP に「モンスターid + 仕掛けの番号」の名前で足す。 */
{
const KEY = "reviewquest.zukan.v1", XP = 300;
const FIELDS = [
  ["ui", "UI/UX", "#c96f82"], ["py", "Python・英語", "#6488c0"], ["nw", "ネットワーク・アルゴリズム", "#4f9f98"],
  ["se", "セキュリティ・プログラミング", "#8f7ac2"], ["we", "Web・React", "#c5825a"], ["ds", "データサイエンス", "#b8a05a"]
];
/* 7つの教え方: [困った状況, 助け方, まだ中身がないときに自分で埋めるためのヒント] */
const WAYS = [null,
  ["理屈がわからない", "仕組みを解説", "「なぜそうなる？」を、原因→途中→結果の順に3行で書いてみましょう。"],
  ["調べているところ", "奥の奥まで具体的に", "調べたページの名前と、そこに書いてあった具体的な手順や数字を書いてみましょう。"],
  ["つまらない", "身近なものでたとえる", "果物、学校、好きなキャラクターなど、身近なものに置きかえて書いてみましょう。"],
  ["どう動くか見えない", "中を透かして見せる", "途中で中身がどう変わるかを、1手ずつ順番に書いてみましょう。"],
  ["比べてもピンとこない", "並べて違いを見せる", "2つを並べて、違うところを3つ書いてみましょう。"],
  ["重くて手が出ない", "先に結果を見せる", "完成するとどうなるかを先に書き、そこから必要なものを逆にたどってみましょう。"],
  ["眠くなる", "漫画とゲームで短く", "4コマ漫画にするなら？ 1コマ1行で、4行だけ書いてみましょう。"]];
/* v=詩の一行, w=最初にすすめる教え方, t=復習ノートに入れる用語, ok=合格条件 */
const MON = [
  {id:"ui1",v:"そろわない積み木は、誰にも読まれない手紙。",n:"ズレモン",b:"余白・整列・色・文字",a:"見づらい画面を、自分の手で見やすく直せる",s:"身近なアプリや自作の画面を1つ選び、「なんか見づらい」と思う所を3つ指さす。",ok:["見づらい画面を1つ選び、余白・整列・色・文字の4つを直した","直した理由を、4つとも言葉で説明できた","直す前と後を他の人に見せて、後のほうが見やすいと言われた"],t:["余白","整列","コントラスト"],w:5},
  {id:"ui2",v:"行き先を忘れた足あとだけが、夜に残る。",n:"マヨイネコ",b:"使う人の目的と画面の流れ",a:"目的から逆算して、3画面のアプリを設計できる",s:"「誰が、何をしたくて開くのか」を1文で書き、紙に四角を3つ描く。",ok:["使う人の目的を1文で書いた","目的まで3画面でたどり着く流れを、紙か画面に描いた","説明なしで他の人に見せて、次に押す所を当ててもらえた"],t:["ユーザー","目的","画面遷移"],w:3},
  {id:"ui3",v:"触れてほしいのに、触れた手を傷つける。",n:"トゲボタン",b:"使いにくさの見つけ方",a:"使いにくい所を見つけて、改善案を出せる",s:"誰かに自作の画面を使ってもらい、口を出さずに手が止まる所を見る。",ok:["他の人が使う様子を、口を出さずに観察した","手が止まった所を3つ書き出した","そのうち1つを直し、もう一度使ってもらって止まらなくなった"],t:["ユーザビリティ","観察","改善案"],w:5},
  {id:"py1",v:"箱の底で、まだ名前のない数字が眠っている。",n:"ハコヘビ",b:"変数・関数・ファイル",a:"家計のCSVを読んで、合計を出す道具を作れる",s:"品名と金額だけの3行のCSVを作り、まず1行目を画面に出す。",ok:["CSVを読み、費目ごとの合計を出せた","計算の部分を関数に分けた","お手本を見ずに、最初から書き直せた"],t:["変数","関数","ファイル"],w:4},
  {id:"py2",v:"赤い叫びは、ほんとうは道しるべだった。",n:"アカモジオニ",b:"エラー文の読み方",a:"初めて見るエラーを、自力で直せる",s:"動くコードから文字を1つ消してわざと壊し、エラーの一番下の行を読む。",ok:["エラーの種類、場所、理由の3つを読み取れた","初めて見るエラーを3つ、自力で直せた","直し方を、次の自分のために1行ずつメモした"],t:["例外","トレースバック","行番号"],w:2},
  {id:"py3",v:"知らない言葉の森で、答えはずっと待っている。",n:"ヨミフクロウ",b:"英語の公式ドキュメント",a:"知りたいことを、公式ページで調べられる",s:"docs.python.org で、使ったことのある関数を1つ開き、例のコードだけを見る。",ok:["知りたい関数のページを、公式サイトで見つけた","英語の説明から、引数と戻り値を読み取れた","そこで知った使い方を、自分のコードで動かした"],t:["引数","戻り値","公式ドキュメント"],w:2},
  {id:"nw1",v:"届かなかった声は、どこで雨に濡れている？",n:"パケットン",b:"URLから画面が出るまでの流れ",a:"つながらない原因が、どこにあるかを絞れる",s:"ブラウザの開発者ツールで「ネットワーク」を開き、好きなページを読み込む。",ok:["URLを入れてから表示までを、何も見ずに図で描けた","わざと間違えたURLを開き、名前が見つからない失敗と404の違いを説明できた","つながらない時に確かめる順番を、3段階で書けた"],t:["DNS","リクエスト","レスポンス"],w:3},
  {id:"nw2",v:"土の中、光はいつも半分だけ残されている。",n:"サガシモグラ",b:"探索と並べ替え",a:"データの量に合わせて、速い方法を選べる",s:"トランプを1〜13まで並べ、好きな数字を「真ん中から」探して回数を数える。",ok:["順番に探す方法と、半分ずつ探す方法を自分で書いた","データを10倍に増やし、かかる回数の増え方の違いを確かめた","半分ずつ探す方法が使えない場面を1つ説明できた"],t:["線形探索","二分探索","計算量"],w:4},
  {id:"nw3",v:"しまう場所を間違えた思い出は、もう見つからない。",n:"イレモノガニ",b:"配列・辞書・スタック",a:"目的に合うデータの入れ物を選べる",s:"買い物リスト、電話帳、「元に戻す」ボタン。それぞれどの入れ物が合うか予想する。",ok:["3つの入れ物を、それぞれ1回ずつ使って動かした","自分の作りたい物で、どれを使うか理由つきで選べた","違う入れ物に替えると何が困るかを説明できた"],t:["配列","辞書","スタック"],w:3},
  {id:"se1",v:"鍵穴の向こうから、元に戻らない秘密が見ている。",n:"カギアナゴースト",b:"認証と暗号の基本",a:"パスワードを安全に扱う理由と方法を説明できる",s:"「サイトの人は、自分のパスワードを見られるのか？」を予想してから調べる。",ok:["認証と認可の違いを、例つきで説明できた","ハッシュ化と暗号化の違いを、他の人に説明して伝わった","ログインの見本を動かし、保存データに元のパスワードがないことを確かめた"],t:["認証","暗号化","ハッシュ化"],w:1},
  {id:"se2",v:"小さな穴ひとつで、城は静かに朽ちていく。",n:"アナアケムシ",b:"代表的な攻撃と対策",a:"自分で作った道具の弱点を見つけて直せる",s:"自作の入力欄に <b>太字</b> と入れ、文字のまま出るか、太字になるかを見る。",ok:["XSSとSQLインジェクションが起きる理由を説明できた","自分で作った道具だけを調べ、弱い所を1つ見つけた","そこを直し、同じ入力でもう起きないことを確かめた"],t:["XSS","SQLインジェクション","エスケープ"],w:1},
  {id:"se3",v:"半分だけの体で、完成する朝を夢に見る。",n:"ミカンセイ",b:"設計から完成まで",a:"小さな道具を、1人で最後まで作れる",s:"「自分の毎日の面倒」を1つ選び、できることを1つだけに絞って紙に書く。",ok:["作る前に、できること・やらないことを書いた","小さな道具を1人で完成させた","他の人が、説明なしで使えた"],t:["要件","設計","テスト"],w:6},
  {id:"we1",v:"骨だけの家に、灯りをともすのは誰。",n:"ホネグミン",b:"HTMLとCSS",a:"自分のページを、何もない所から作れる",s:"メモ帳に <h1>こんにちは</h1> とだけ書いて保存し、ブラウザで開く。",ok:["見出し、文章、画像、リンクのあるページを作った","スマホの幅でも崩れないようにした","お手本を見ずに、もう1ページ作れた"],t:["HTML","CSS","タグ"],w:4},
  {id:"we2",v:"呼ばれるまで動けない。だから、呼んでほしい。",n:"ウゴカンゾウ",b:"JavaScript",a:"押すと変わる、動く画面を作れる",s:"ボタンを1つ置き、押したら文字が変わるようにする。",ok:["ボタンを押すと表示が変わる画面を作った","入力した文字を使って、結果を変えられた","動かない時に、開発者ツールで原因を見つけて直せた"],t:["イベント","関数","DOM"],w:7},
  {id:"we3",v:"分かれるたびに、同じ記憶を抱いている。",n:"ブンレツスライム",b:"Reactの部品と状態",a:"小さなアプリを作って、公開できる",s:"作りたい画面の絵を描き、部品ごとに線で囲む。",ok:["画面を3つ以上の部品に分けて作った","状態(state)が変わると、画面も変わるアプリにした","公開したURLを他の人が開いて使えた"],t:["コンポーネント","state","props"],w:6},
  {id:"ds1",v:"ぽっかり空いた場所に、いたはずの誰か。",n:"ヌケガラン",b:"CSVの整え方",a:"抜けや変な値を見つけて、理由つきで直せる",s:"表を開いて、空っぽのマスと、ひとつだけ大きすぎる数字を探す。",ok:["抜けている値と外れ値を、プログラムで見つけた","消す・埋める・残すを、理由つきで選んだ","元のデータを残したまま、整えた版を別に保存した"],t:["欠損値","外れ値","前処理"],w:5},
  {id:"ds2",v:"真ん中に立っても、みんなの顔は見えない。",n:"ヘイキンガメ",b:"平均・中央値・相関",a:"データの特徴を、言葉で説明できる",s:"身近な数字を5つ集めて平均を出し、「本当に真ん中っぽい？」と疑う。",ok:["平均と中央値が大きくずれるデータを、自分で作れた","どちらを使うべきか、理由つきで選べた","相関があっても原因とは限らない例を1つ言えた"],t:["平均","中央値","相関"],w:5},
  {id:"ds3",v:"まだ来ない明日が、硝子の奥で揺れている。",n:"ヨソクダマ",b:"簡単な予測",a:"予測モデルを作り、当たり具合を評価できる",s:"気温とアイスの売上のような2列の表を見て、次の数字を勘で当てる。",ok:["データを、学習用とテスト用に分けた","予測モデルを作り、テスト用で当たり具合を数字にした","「いつも平均を答えるだけ」の予測より良いか比べた"],t:["学習データ","テストデータ","評価"],w:6}
];
const fieldOf = m => FIELDS.find(f => m.id.startsWith(f[0]));
const byId = id => MON.find(m => m.id === id);

/* ---------- モンスターの絵 ---------- */
const eye = (x,y,r=6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x+r*.2}" cy="${y+r*.15}" r="${r*.55}" fill="#1d2433"/><circle cx="${x+r*.4}" cy="${y-r*.15}" r="${r*.2}" fill="#fff"/>`;
const eyes = (x,y,g=11,r=6) => eye(x-g,y,r)+eye(x+g,y,r);
const smile = (x,y,w=7) => `<path d="M${x-w} ${y}q${w} ${w} ${w*2} 0" fill="none" stroke="#1d2433" stroke-width="2.6" stroke-linecap="round"/>`;
/* C=体の色, D=影の色, L=明るい色 に置きかわる */
const ART = {
ui1:`<rect x="22" y="66" width="52" height="20" rx="6" fill="D"/><rect x="34" y="46" width="50" height="22" rx="6" fill="C" transform="rotate(5 59 57)"/><rect x="18" y="20" width="54" height="29" rx="8" fill="C" transform="rotate(-8 45 34)"/><path d="M24 44l46-6" stroke="D" stroke-width="4"/>${eyes(45,33)}${smile(46,41,5)}<path d="M44 57h28M30 76h22" stroke="L" stroke-width="4" stroke-linecap="round"/>`,
ui2:`<path d="M66 84q22 2 18-20-2-9-9-6" fill="none" stroke="D" stroke-width="7" stroke-linecap="round"/><ellipse cx="50" cy="73" rx="22" ry="17" fill="D"/><path d="M24 48L22 18l17 11h22l17-11-2 30q-4 20-26 20T24 48z" fill="C"/><path d="M27 26l8 6-7 6zM73 26l-8 6 7 6z" fill="L"/>${eyes(50,44,12,7)}<path d="M47 54h6l-3 4z" fill="#1d2433"/><path d="M20 53l13 1M20 60l13-2M80 53l-13 1M80 60l-13-2" stroke="#1d2433" stroke-width="1.6"/><path d="M44 21q0-8 7-8t6 6q0 4-5 5" fill="none" stroke="L" stroke-width="4" stroke-linecap="round"/>`,
ui3:`<path d="M50 8l8 14 15-7 0 16 17 2-10 13 13 11-15 7 5 15-16-1-3 15-14-8-14 8-3-15-16 1 5-15-15-7 13-11L10 33l17-2 0-16 15 7z" fill="D"/><circle cx="50" cy="50" r="27" fill="C"/><path d="M30 40q8-13 24-12" stroke="L" stroke-width="5" fill="none" stroke-linecap="round"/>${eyes(50,50)}<path d="M31 41l12 4M69 41l-12 4" stroke="#1d2433" stroke-width="3" stroke-linecap="round"/><path d="M43 65q7-6 14 0" fill="none" stroke="#1d2433" stroke-width="2.6" stroke-linecap="round"/>`,
py1:`<path d="M52 72V48q0-8-12-8T28 28q0-16 20-16 24 0 24 22v38z" fill="C"/><path d="M62 72V40" stroke="L" stroke-width="5" stroke-dasharray="4 6"/>${eyes(44,25,9)}<path d="M30 34l-12 3m0 0l-5-3m5 3l-4 4" stroke="#e33560" stroke-width="2.6" fill="none"/><path d="M18 60h64v26a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4z" fill="#c98d4f"/><path d="M18 60l-8 10h30l8-10zM82 60l8 10H60l-8-10z" fill="#e0aa6d"/>`,
py2:`<path d="M27 30L18 8l18 11zM73 30l9-22-18 11z" fill="#ffe9a8"/><path d="M20 50q0-32 30-32t30 32q0 38-30 38T20 50z" fill="#ef4565"/><path d="M24 62q4 26 26 26t26-26q-12 12-26 12T24 62z" fill="#b92747"/>${eyes(50,45,13,7)}<path d="M28 34l16 6M72 34l-16 6" stroke="#1d2433" stroke-width="4" stroke-linecap="round"/><path d="M36 61h28v8H36z" fill="#1d2433"/><path d="M39 61l3 6 3-6M55 61l3 6 3-6" fill="#fff"/><path d="M50 22v7" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="34" r="2" fill="#fff"/>`,
py3:`<path d="M22 34L20 12l18 9h24l18-9-2 22v24q0 24-28 24T22 58z" fill="C"/><path d="M22 44q-8 20 6 32zM78 44q8 20-6 32z" fill="D"/><circle cx="38" cy="38" r="14" fill="L"/><circle cx="62" cy="38" r="14" fill="L"/>${eyes(50,38,12,8)}<path d="M46 46h8l-4 8z" fill="#ffb020"/><path d="M50 70q-14-8-30-3v22q16-5 30 3 14-8 30-3V67q-16-5-30 3z" fill="#fff"/><path d="M50 70v22M27 73q9-1 17 3M27 80q9-1 17 3M73 73q-9-1-17 3M73 80q-9-1-17 3" stroke="#8c96ab" stroke-width="2" fill="none"/>`,
nw1:`<path d="M24 42Q2 30 6 18q14 2 26 16zM76 42q22-12 18-24-14 2-26 16z" fill="L"/><path d="M38 80v10h-7M62 80v10h7" stroke="D" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="22" y="28" width="56" height="54" rx="8" fill="C"/><path d="M22 66h56v8a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8z" fill="D"/><path d="M44 28h12v15l-6-4-6 4z" fill="L"/>${eyes(50,53,13)}${smile(50,62,6)}`,
nw2:`<path d="M6 90q8-22 44-22t44 22z" fill="#a9744a"/><path d="M24 78V46q0-26 26-26t26 26v32q-26 10-52 0z" fill="C"/><ellipse cx="50" cy="60" rx="15" ry="11" fill="L"/><ellipse cx="50" cy="54" rx="6" ry="4" fill="#e33560"/>${eyes(50,42,12,5)}${smile(50,62,5)}<circle cx="78" cy="40" r="13" fill="#dff4ff" fill-opacity=".8" stroke="#1d2433" stroke-width="4"/><path d="M71 51l-9 18" stroke="#1d2433" stroke-width="6" stroke-linecap="round"/><path d="M22 74l-9-4M22 78l-10 1" stroke="D" stroke-width="5" stroke-linecap="round"/>`,
nw3:`<path d="M26 72l-14 10M30 78l-9 11M74 72l14 10M70 78l9 11" stroke="D" stroke-width="5" stroke-linecap="round"/><path d="M24 62Q6 58 10 42M76 62q18-4 14-20" fill="none" stroke="D" stroke-width="6"/><path d="M10 46Q-2 32 12 22l1 11 9-7q4 16-12 20zM90 46q12-14-2-24l-1 11-9-7q-4 16 12 20z" fill="C"/><ellipse cx="50" cy="68" rx="29" ry="18" fill="C"/><path d="M28 24h44v28H28z" fill="#c98d4f"/><path d="M28 24h44v8H28z" fill="#e0aa6d"/><path d="M42 32v20M58 32v20" stroke="#8b5a2b" stroke-width="2.5"/>${eyes(50,64)}${smile(50,75,6)}`,
se1:`<path d="M20 88V46q0-32 30-32t30 32v42l-10-8-10 8-10-8-10 8-10-8z" fill="C"/><path d="M68 20q12 9 12 26v42l-10-8z" fill="D"/>${eyes(48,40,13,7)}<circle cx="48" cy="59" r="7" fill="#1d2433"/><path d="M48 60l6 15H42z" fill="#1d2433"/><path d="M28 30q4-8 12-10" stroke="L" stroke-width="4" fill="none" stroke-linecap="round"/>`,
se2:`<path d="M28 42L12 34M24 56H8M28 70l-14 9M72 42l16-8M76 56h16M72 70l14 9" stroke="#1d2433" stroke-width="4" stroke-linecap="round"/><path d="M40 20q-4-12-13-12M60 20q4-12 13-12" stroke="#1d2433" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="60" rx="28" ry="29" fill="C"/><path d="M50 40v49q28-2 28-29 0-12-6-20z" fill="D"/><path d="M50 40v49" stroke="#1d2433" stroke-width="2.5"/><circle cx="37" cy="58" r="6" fill="#1d2433"/><circle cx="64" cy="54" r="5" fill="#1d2433"/><circle cx="62" cy="73" r="6" fill="#1d2433"/><path d="M28 36q2-22 22-22t22 22q-22 10-44 0z" fill="L"/>${eyes(50,29)}`,
se3:`<path d="M50 16V8" stroke="#1d2433" stroke-width="3"/><path d="M50 10q6-10 16-5-5 9-16 5z" fill="#46b36b"/><path d="M34 80v10M64 80v10" stroke="D" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="50" r="34" fill="#ff9d2e"/><path d="M50 16a34 34 0 0 1 0 68z" fill="none" stroke="D" stroke-width="3" stroke-dasharray="5 5"/><path d="M58 17a34 34 0 0 1 26 33l-13 3 3 12-14 2 1 15q-8 2-11 2V60l8-8-8-10 10-8z" fill="L"/><circle cx="70" cy="40" r="5" fill="D"/><path d="M66 58h9" stroke="D" stroke-width="4" stroke-linecap="round"/>${eyes(40,46,9)}${smile(38,60,6)}`,
we1:`<path d="M26 74L10 60l16-14M74 74l16-14-16-14" fill="none" stroke="C" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 56v32M36 66h28M39 77h22" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M36 66h28M39 77h22M50 60v28" stroke="D" stroke-width="1.5"/><path d="M24 32q0-22 26-22t26 22q0 14-10 18v8H34v-8q-10-4-10-18z" fill="#fff"/><path d="M66 50q10-4 10-18 0-12-9-18 4 24-9 44h8z" fill="L"/><circle cx="39" cy="34" r="8" fill="#1d2433"/><circle cx="61" cy="34" r="8" fill="#1d2433"/><circle cx="41" cy="33" r="3" fill="C"/><circle cx="63" cy="33" r="3" fill="C"/><path d="M43 51v7M50 51v7M57 51v7" stroke="#1d2433" stroke-width="2"/>`,
we2:`<path d="M26 62h56v26H68V78H42v10H26z" fill="D"/><ellipse cx="56" cy="54" rx="32" ry="24" fill="C"/><ellipse cx="70" cy="40" rx="15" ry="19" fill="D"/><circle cx="38" cy="40" r="23" fill="C"/><ellipse cx="58" cy="38" rx="11" ry="16" fill="L"/><path d="M22 44q-10 14-8 32 1 8 10 6" fill="none" stroke="C" stroke-width="10" stroke-linecap="round"/><path d="M28 58l-1 12" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${eyes(34,37,8,5)}<path d="M20 29l10-2M36 27l10 2" stroke="#1d2433" stroke-width="2.6" stroke-linecap="round"/>`,
we3:`<path d="M8 86q-4-24 14-28 6-2 9 2 4-34 24-34 22 0 24 36 14 0 14 14 0 10-8 10z" fill="C"/><path d="M8 86q0-8 2-12 40 10 83 2 0 10-8 10z" fill="D"/><path d="M42 40q4-8 12-9" stroke="L" stroke-width="5" fill="none" stroke-linecap="round"/>${eyes(56,55,11,7)}${smile(56,66,7)}${eyes(20,70,5,3.5)}${eyes(84,73,4,3)}<circle cx="26" cy="32" r="8" fill="C"/><circle cx="82" cy="24" r="5" fill="C"/>`,
ds1:`<path d="M50 10q28 6 26 42-2 34-26 40-24-6-26-40Q22 16 50 10z" fill="C"/><path d="M50 10q28 6 26 42-2 34-26 40z" fill="D"/><path d="M27 60h46M31 72h38M38 83h24" stroke="L" stroke-width="3"/><path d="M46 12l5 12-6 9 8 10" stroke="#1d2433" stroke-width="3" fill="none"/><ellipse cx="38" cy="46" rx="7" ry="9" fill="#1d2433"/><ellipse cx="62" cy="46" rx="7" ry="9" fill="#1d2433"/><circle cx="39" cy="47" r="3" fill="#fff"/><circle cx="63" cy="47" r="3" fill="#fff"/><path d="M36 64h11v11H36zM56 70h10v9H56z" fill="#1d2433"/>`,
ds2:`<path d="M28 78v10M68 78v10" stroke="#5a9a4a" stroke-width="10" stroke-linecap="round"/><circle cx="86" cy="58" r="13" fill="#79bf62"/><path d="M4 78q20 0 28-28 6-24 16-24t16 24q8 28 28 28z" fill="C"/><path d="M48 26q10 0 16 24 8 28 28 28H48z" fill="D"/><path d="M4 78h84" stroke="L" stroke-width="6" stroke-linecap="round"/><path d="M48 28v46" stroke="#1d2433" stroke-width="2.5" stroke-dasharray="4 4"/>${eyes(87,55,5,4)}${smile(88,63,4)}`,
ds3:`<path d="M26 74h48l8 16H18z" fill="#7b4fc9"/><path d="M50 74h24l8 16H50z" fill="#5c37a3"/><circle cx="50" cy="44" r="34" fill="C"/><path d="M74 20a34 34 0 0 1-48 48q34 2 48-48z" fill="D"/><path d="M24 36q4-14 16-19" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M26 58l12-6 10 4 12-14 14-8" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><circle cx="74" cy="34" r="4" fill="#e33560"/>${eyes(46,38,10)}`
};
const mix = (c,w,p) => { const h=i=>parseInt(c.slice(i,i+2),16), k=i=>Math.round(h(i)*(1-p)+w*p); return `rgb(${k(1)},${k(3)},${k(5)})` };
const sprite = m => { const c = fieldOf(m)[2];
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="91" rx="36" ry="5" fill="#1d2433" opacity=".18"/><g class="sp">${ART[m.id].replace(/"C"/g,`"${c}"`).replace(/"D"/g,`"${mix(c,20,.32)}"`).replace(/"L"/g,`"${mix(c,255,.6)}"`)}</g></svg>` };

/* ---------- 記録(この端末のブラウザに保存) ---------- */
let rec = {};
const clean = o => { const r = {};
  for (const m of MON) { const x = o && o[m.id]; if (!x || typeof x !== "object") continue;
    const memo = {}; for (let i=1;i<8;i++) if (x.memo && typeof x.memo[i]==="string") memo[i]=x.memo[i].slice(0,4000);
    r[m.id] = {c:m.ok.map((_,i)=>!!(x.c&&x.c[i])), ev:String(x.ev||"").slice(0,4000), done:/^\d{4}-\d\d-\d\d$/.test(x.done)?x.done:"", xp:!!x.xp, memo}; }
  return r };
const load = () => { try { rec = clean(JSON.parse(localStorage.getItem(KEY))) } catch (e) { } };
let saveOk = true;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(rec)); saveOk = true } catch (e) { saveOk = false } };
const get = m => rec[m.id] || (rec[m.id] = {c:m.ok.map(()=>false), ev:"", done:"", xp:false, memo:{}});
const localDay = () => { const d=new Date(), p=n=>String(n).padStart(2,"0"); return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate()) };
const isDone = m => !!(rec[m.id] && rec[m.id].done);
const esc = s => s.replace(/[&<>"']/g, c => "&#"+c.charCodeAt(0)+";");

/* 夜の町。討伐した数だけ、窓に灯りがともる */
const town = n => { let g = "", k = 0;
  const lit = MON.map(isDone), H = [[14,52,34],[52,72,26],[82,44,40],[126,84,30],[160,58,36],[200,76,28],[232,48,38],[274,66,32],[310,82,34]];
  for (let i=0;i<46;i++) { const x=(i*53)%360, y=(i*37)%120; g += `<path d="M${x} ${y}l-3 13" stroke="#b9c3d6" stroke-opacity=".28"/>` }
  H.forEach(([x,h,w],i) => { const y=170-h; g += `<path d="M${x} 170V${y}l${w/2} -${10+i%3*6} ${w/2} ${10+i%3*6}V170z" fill="${i%2?"#17131d":"#1e1926"}"/>`;
    for (let j=0;j<2;j++) { const on = lit[k++], wx=x+w/2-4, wy=y+8+j*17; g += on ? `<circle cx="${wx+4}" cy="${wy+5}" r="13" fill="#f0d9a8" opacity=".22"/><rect x="${wx}" y="${wy}" width="8" height="10" rx="1" fill="#f0d9a8"/>` : `<rect x="${wx}" y="${wy}" width="8" height="10" rx="1" fill="#3a3246"/>` } });
  return `<svg class="town" viewBox="0 0 360 170" preserveAspectRatio="xMidYMax slice" role="img" aria-label="雨の夜の町。${n}個の窓に灯りがともっている"><defs><linearGradient id="zsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2438"/><stop offset="1" stop-color="#66566f"/></linearGradient></defs><path d="M0 0h360v170H0z" fill="url(#zsky)"/><circle cx="296" cy="36" r="19" fill="#d9d3dd" opacity=".85"/><circle cx="288" cy="32" r="17" fill="#3a3148"/><path d="M0 170v-44q60-34 120-12t120-14 120 6v64z" fill="#4a3f56"/>${g}</svg>` };

/* ---------- 一覧 ---------- */
const root = document.getElementById("zukan");
const $ = s => root.querySelector(s);
function list() {
  const n = MON.filter(isDone).length;
  const next = MON.find(m => rec[m.id] && !isDone(m)) || MON.find(m => !isDone(m));
  root.innerHTML = `<section class="zhero">${town(n)}<div class="in"><h2>基礎完了の図鑑</h2><p class="verse">ひとつ「できる」たび、ひとつ窓に灯りがともる。</p><p class="n">${n}<small> / ${MON.length} の灯り</small></p>${next ? `<a class="go" href="#zukan-${next.id}">${rec[next.id]?`${next.n}との続きへ`:`「${next.b}」に会いにいく`}</a>` : "<p>町じゅうに灯りがともりました。</p>"}</div></section>` +
    FIELDS.map(f => { const ms = MON.filter(m => fieldOf(m)===f);
      return `<section class="zf" style="--c:${f[2]}"><header><h3>${f[1]}</h3><span class="chip">${ms.filter(isDone).length} / ${ms.length}</span></header><div class="zgrid">` +
      ms.map(m => { const r = rec[m.id], k = r ? r.c.filter(Boolean).length : 0;
        return `<a class="zm ${isDone(m)?"done":r?"":"shadow"}" href="#zukan-${m.id}"><div class="pic">${sprite(m)}</div>${isDone(m)?'<i class="zstamp">討伐</i>':""}<b>${r?m.n:"？？？"}</b><span>${m.b}${r&&!isDone(m)?`<br>挑戦中 ${k}/${m.ok.length}`:""}</span></a>` }).join("") + `</div></section>` }).join("") +
    `<details><summary>図鑑の記録を控える・戻す</summary><div class="zf" style="margin-top:8px"><p class="note">記録はこのブラウザの中だけに保存されます。別の端末へ移すときや、念のための控えに使ってください。</p><textarea id="zbk" aria-label="図鑑の記録"></textarea><div class="row"><button id="zout">今の記録を出してコピー</button><button id="zin">貼り付けた記録に戻す</button></div><p class="note" id="zbm" role="status"></p></div></details>`;
  $("#zout").onclick = () => { const t = $("#zbk"); t.value = JSON.stringify(rec); t.select();
    const ng = () => { $("#zbm").textContent = "上の枠に記録を出しました。選択してあるので、コピーしてください。" };
    try { navigator.clipboard.writeText(t.value).then(() => { $("#zbm").textContent = "コピーしました。メモ帳などに貼り付けて保管してください。" }, ng) } catch (e) { ng() } };
  let armed = "";
  $("#zin").onclick = () => { const v = $("#zbk").value; let o = null; try { o = clean(JSON.parse(v)) } catch (e) { }
    if (!o || !Object.keys(o).length) { $("#zbm").textContent = "図鑑の記録として読めませんでした。控えた文字を、全部そのまま貼り付けてください。"; return }
    if (armed !== v) { armed = v; $("#zbm").textContent = `討伐 ${Object.values(o).filter(x=>x.done).length} 体の記録です。今の記録と入れ替えるなら、もう一度押してください。`; return }
    /* 討伐XPは1体1回だけ。移した先でまだもらっていない分だけ足し、もらった印は消さない */
    let add = 0; for (const m of MON) { const a = o[m.id], b = rec[m.id]; if (a && a.xp && !(b && b.xp)) add++; if (b && b.xp) (o[m.id] || (o[m.id] = {c:m.ok.map(()=>false), ev:"", done:"", xp:true, memo:{}})).xp = true }
    rec = o; save(); if (add && window.RQ) RQ.addXp(add*XP); list(); $("details").open = true; $("#zbm").textContent = "記録を戻しました。" + (add ? `討伐の ${add*XP} XP も足しました。` : "") };
}

/* ---------- 1体の画面 ---------- */
let way = 0;
function detail(m) {
  const r = get(m); save(); way = 0;
  const f = fieldOf(m);
  root.innerHTML = `<div class="row sp"><a class="chip" href="#zukan">← 図鑑へ戻る</a><span class="chip">${f[1]}</span></div>
  <section class="zstage" id="zst" style="--c:${f[2]}"></section>
  <section class="card"><dl class="zgo"><div><dt>倒す基礎</dt><dd>${m.b}</dd></div><div><dt>倒すと</dt><dd><b>${m.a}</b></dd></div><div><dt>最初の一歩</dt><dd>${esc(m.s)}</dd></div></dl></section>
  <section class="card"><h3>確かめ方(全部できたら合格)</h3>${m.ok.map((t,i)=>`<label class="zck"><input type="checkbox" id="zc${i}" ${r.c[i]?"checked":""}><span>${t}</span></label>`).join("")}
    <label for="zev"><b>何を、どうやって自力でやった？</b></label><textarea id="zev" placeholder="例: 家計簿のCSVを読んで、食費だけの合計を出した。日付の所でつまずいたけど直せた。"></textarea>
    <div class="row"><button class="primary" id="zkill">討伐する</button><button class="link" id="zundo">討伐を取り消す</button></div><p class="note" id="zmsg" role="status"></p></section>
  <section class="card"><h3>つまずいた？ 今の気分に近いものを選んでください</h3><div class="zhelp">${WAYS.slice(1).map((w,i)=>`<button data-w="${i+1}" aria-pressed="false">${w[0]}${m.w===i+1?"<em>おすすめ</em>":""}<small>${w[1]}${HELP[m.id+(i+1)]?"":"(自分で書く枠)"}</small></button>`).join("")}</div><div id="zp"></div></section>
  <section class="card"><h3>覚えることは、必要になってから</h3><p>やってみて足りなかった知識だけ、ノートにまとめて復習クエストの問題にできます。</p><div class="row"><button id="znote">「${m.t.join("・")}」のノートを作る</button></div></section>`;
  $("#zev").value = r.ev;
  stage(m);
  m.ok.forEach((_,i) => { $("#zc"+i).onchange = e => { r.c[i] = e.target.checked; save(); stage(m, e.target.checked ? "hit" : "") } });
  $("#zev").oninput = e => { r.ev = e.target.value; save(); stage(m) };
  $("#zkill").onclick = () => { r.done = localDay(); const first = !r.xp; r.xp = true; save(); if (first && window.RQ) RQ.addXp(XP); stage(m, "win");
    $("#zmsg").textContent = `${m.n}を討伐！ ${first?"+"+XP+" XP。":""}「${m.a}」が、もうあなたの力です。${saveOk?"":"ただし、このブラウザでは記録を保存できません。"}` };
  $("#zundo").onclick = () => { r.done = ""; save(); stage(m); $("#zmsg").textContent = "取り消しました。もう一度確かめてから討伐できます。" };
  root.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { way = way === +b.dataset.w ? 0 : +b.dataset.w;
    root.querySelectorAll("[data-w]").forEach(x => x.setAttribute("aria-pressed", String(+x.dataset.w === way))); help(m) });
  $("#znote").onclick = () => { if (window.RQ) RQ.addNote(`【${f[1]} ${m.b}】\n\n# 用語\n` + m.t.map(t => `【${t}】は、ここに定義を書く。`).join("\n") + `\n\n# 自信がない所\n【？ここに用語】は、ここに内容を書く。\n`); location.hash = "review" };
}
function stage(m, fx) {
  const r = get(m), left = m.ok.length - r.c.filter(Boolean).length, all = !left && r.ev.trim().length >= 5;
  const s = $("#zst");
  s.className = "zstage" + (r.done ? " done" : ""); if (fx) { void s.offsetWidth; s.classList.add(fx) }
  s.innerHTML = `<h2>${m.n}</h2><p class="verse">${m.v}</p>${sprite(m)}${r.done?'<i class="zstamp">討伐</i>':""}<div class="hp">${r.done ? r.done.replace(/-/g,"/")+" に討伐" : `HP ${left} / ${m.ok.length}<div class="zbar"><i class="${left===1?"low":""}" style="width:${left/m.ok.length*100}%"></i></div>`}</div>`;
  $("#zkill").disabled = !all || !!r.done; $("#zkill").hidden = !!r.done; $("#zundo").hidden = !r.done;
  $("#zmsg").textContent = !saveOk ? "このブラウザでは記録を保存できません。閉じると消えます。" : r.done || all ? "" : left ? "できたものにチェックを入れると、HPが減ります。" : "最後に、やったことを1行書くと討伐できます。";
}
function help(m) {
  const p = $("#zp"); if (!way) { p.innerHTML = ""; return }
  const w = WAYS[way], H = HELP[m.id+way], r = get(m);
  p.innerHTML = `<div class="zpanel"><h3>${w[1]}</h3><div id="zh" class="zf"></div><label for="zmemo"><b>${H?"自分の言葉でメモ":"ここはまだ空いています。自分で埋めてみましょう"}</b></label>${H?"":`<p class="note">${w[2]}</p>`}<textarea id="zmemo"></textarea></div>`;
  $("#zmemo").value = r.memo[way] || "";
  const k = way; $("#zmemo").oninput = e => { r.memo[k] = e.target.value; save() };
  if (H) H($("#zh")); else $("#zh").remove();
}

/* ---------- 教え方の中身 ---------- */
/* 共通の置き場。分野ごとの続きは help-ui.js などの別ファイルから window.RQZ.HELP に足す */
const HELP = {
/* 5: 並べて違いを見せる */
ui15(e) { e.innerHTML = `<p>同じお知らせです。中の言葉は1文字も変えていません。</p><div class="two"><figure><figcaption>直す前</figcaption><div class="mk bad"><i class="a">りんご祭り</i><i class="b">10月5日 10時から</i><i class="c">場所は中央公園です</i><i class="d">申し込む</i></div></figure><figure><figcaption>直した後</figcaption><div class="mk good"><i class="a">りんご祭り</i><i class="b">10月5日 10時から</i><i class="c">場所は中央公園です</i><i class="d">申し込む</i></div></figure></div>
<table><tr><th></th><th>直す前</th><th>直した後</th></tr><tr><th>余白</th><td>ふちに詰まっている</td><td>まわりに空きがある</td></tr><tr><th>整列</th><td>左、中央、右がバラバラ</td><td>左端がそろっている</td></tr><tr><th>色</th><td>5色以上で、黄色に白文字は読めない</td><td>黒と灰色に、押す所だけ青</td></tr><tr><th>文字</th><td>全部同じ大きさ</td><td>大事な題名だけ大きい</td></tr></table><p><b>コツ:</b> 迷ったら、色を減らす、左端をそろえる、空きを増やす。この順に試してください。</p>` },
/* 4: 中を透かして見せる */
py14(e) {
  const code = ["total = 0","for yen in [120, 300, 80]:","    total = total + yen","print(total)"];
  const S = [[-1,"","","","「1手進める」を押すと、箱の中身が見えます。"],[0,"0","","","total という名前の箱を作り、0 を入れました。"]];
  let t = 0; [120,300,80].forEach(y => { S.push([1,t,y,"",`リストから ${y} を取り出し、yen の箱に入れました。`]); S.push([2,t+y,y,"",`${t} + ${y} を計算し、答えの ${t+y} を total の箱に入れ直しました。`]); t += y });
  S.push([3,t,80,String(t),"最後に total の箱の中身を画面に出しました。これが「合計する」の正体です。"]);
  let i = 0;
  const draw = () => { const s = S[i]; e.innerHTML = `<pre class="zcode">${code.map((c,k)=>`<span class="${k===s[0]?"on":""}">${c}</span>`).join("")}</pre><div class="zbox"><div>total の箱<b>${s[1]}</b></div><div>yen の箱<b>${s[2]}</b></div><div>画面<b>${s[3]}</b></div></div><p aria-live="polite">${s[4]}</p><div class="row"><button id="zb">戻る</button><button class="primary" id="zn">${i===S.length-1?"最初から":"1手進める"}</button></div>`;
    $("#zb").disabled = !i; $("#zb").onclick = () => { i--; draw() }; $("#zn").onclick = () => { i = (i+1)%S.length; draw(); $("#zn").focus() } };
  draw() },
/* 2: 奥の奥まで具体的に */
py22(e) { e.innerHTML = `<p>エラー文は、怒っているのではなく「どこで、何が起きたか」の報告書です。<b>一番下から</b>読みます。</p><pre class="zcode"><span>Traceback (most recent call last):</span><span>  File "kakeibo.py", line 7, in &lt;module&gt;</span><span>    print(totl)</span><span>          ^^^^</span><span class="er">NameError: name 'totl' is not defined. Did you mean: 'total'?</span></pre>
<ol><li><b>一番下の行の左側「NameError」</b>が種類です。名前が見つからない、という意味です。</li><li><b>その右側</b>が理由です。「totl という名前は作られていません。total のことですか？」と、答えまで教えてくれています。</li><li><b>「line 7」</b>が場所です。kakeibo.py の7行目を見ます。</li><li><b>^^^^ の印</b>が、その行の中であやしい所です。</li></ol>
<table><tr><th>よく出る種類</th><th>意味</th><th>最初に見る所</th></tr><tr><td>NameError</td><td>その名前がない</td><td>つづり、作る前に使っていないか</td></tr><tr><td>TypeError</td><td>種類が合わない</td><td>文字と数字を足していないか</td></tr><tr><td>IndexError</td><td>番号が大きすぎる</td><td>番号は0から数える</td></tr><tr><td>KeyError</td><td>辞書にその鍵がない</td><td>列の名前のつづり、空白</td></tr><tr><td>FileNotFoundError</td><td>ファイルがない</td><td>置き場所とファイル名</td></tr><tr><td>SyntaxError</td><td>書き方が違う</td><td>その行と、1つ上の行のカッコ</td></tr></table>
<p><b>さらに奥へ:</b> 報告書に「File」が何段も並ぶのは、関数が関数を呼んだ順番です。下に行くほど新しいので、下から見て、最初に出てくる<b>自分のファイル</b>を直すのが近道です。行番号の案内は「気づいた場所」なので、本当の原因が少し上にあることもあります。</p>` },
/* 3: 身近なものでたとえる */
nw13(e) { e.innerHTML = `<p>ページを開くのは、<b>果物屋さんにぶどうを注文する</b>のとそっくりです。</p><table><tr><th>ぶどうの注文</th><th>本当の動き</th></tr><tr><td>「みどり果物店」の住所を電話帳で調べる</td><td><b>DNS</b>: サイト名から、住所にあたるIPアドレスを調べる</td></tr><tr><td>お店に「もしもし」とつなぎ、本物の店か確かめる</td><td><b>接続</b>: 相手とつながり、証明書を確かめて暗号化する</td></tr><tr><td>「ぶどうを1箱ください」</td><td><b>リクエスト</b>: 「このページをください」</td></tr><tr><td>ひと粒ずつ小箱に分けて届く</td><td><b>パケット</b>: データを小さく分けて送る</td></tr><tr><td>家で房の形に組み直して飾る</td><td><b>表示</b>: ブラウザが組み立てて画面に描く</td></tr></table>
<p><b>困った時の見分け方</b></p><ul><li>住所がわからない(サイトが見つからない)なら、サイト名かDNSの問題。</li><li>電話に出ない(時間切れ)なら、回線かサーバーの問題。</li><li>「その商品はありません」(404)なら、お店には着いています。URLの後ろのほうが違います。</li><li>「店の奥で事故です」(500)なら、サーバーの中の問題。こちらのせいではないことが多いです。</li></ul>
<p><b>豆知識:</b> 小箱は、注文した順に届くとは限りません。番号がついているので、届いた後で正しい順に並べ直せます。</p>` },
nw24(e) {
  let goal = 23, a = 0, lo = 1, hi = 32, b = 0, mid = 0;
  const reset = () => { a = 0; lo = 1; hi = 32; b = 0; mid = 0 };
  const draw = () => { const da = a === goal, db = mid === goal;
    const row = f => `<div class="cells">${Array.from({length:32},(_,i)=>`<i class="${f(i+1)}">${i+1}</i>`).join("")}</div>`;
    e.innerHTML = `<p>1〜32の箱から <b>${goal}</b> を探します。どちらが先に見つけるでしょう？</p><label for="zg">探す数を変える</label><input type="range" id="zg" min="1" max="32" value="${goal}">
    <b>順番に探す: ${a}回${da?" 見つけた！":""}</b>${row(n=>n===a?(da?"hit":"now"):n<a?"no":"")}<b>半分ずつ探す: ${b}回${db?" 見つけた！":""}</b>${row(n=>n===mid?(db?"hit":"now"):n<lo||n>hi?"no":"")}
    <p aria-live="polite">${db ? `半分ずつなら${b}回。箱が2倍の64個に増えても、最大で1回増えるだけです。` : mid ? `真ん中の${mid}と比べて、${goal}がいない側をまるごと捨てました。` : "半分ずつの方法は、真ん中を開けて、いない側をまるごと捨てます。"}</p>
    <div class="row"><button class="primary" id="zn">${da&&db?"もう一度":"1手進める"}</button></div><p class="note">半分ずつ探せるのは、箱が小さい順に並んでいるからです。並んでいない時は使えません。</p>`;
    $("#zg").onchange = x => { goal = +x.target.value; reset(); draw() };
    $("#zn").onclick = () => { if (da && db) reset(); else { if (!da) a++; if (!db) { if (mid) { if (mid < goal) lo = mid+1; else hi = mid-1 } mid = (lo+hi)>>1; b++ } } draw(); $("#zn").focus() } };
  draw() },
/* 1: 仕組みを解説 */
se11(e) {
  e.innerHTML = `<p>安全なサイトは、パスワードそのものを<b>保存しません</b>。元に戻せない形(ハッシュ値)に変えてから保存します。下で変え方を試せます。</p><label for="zw">好きな言葉を入れて、1文字だけ変えてみてください</label><input type="text" id="zw" value="ringo" autocomplete="off"><div class="hash" id="zo"></div><p class="note">計算はこの画面の中だけで行い、どこにも送りません。本物のパスワードは入れないでください。</p>
<ol><li><b>登録:</b> パスワードをハッシュ値に変え、それだけを保存します。</li><li><b>ログイン:</b> 入力された文字を同じ方法で変え、保存した値と比べます。同じなら本人です。</li><li><b>盗まれたとき:</b> 見えるのはハッシュ値だけなので、元の文字はすぐには分かりません。</li></ol>
<table><tr><th></th><th>元に戻せる？</th><th>使う場面</th></tr><tr><th>暗号化</th><td>鍵があれば戻せる</td><td>あとで読むもの(通信、メッセージ)</td></tr><tr><th>ハッシュ化</th><td>戻せない</td><td>比べるだけでよいもの(パスワード)</td></tr></table>
<p><b>なぜそれだけでは足りない？</b> 「よくある言葉のハッシュ値」を先に大量に計算しておけば、見比べて当てられてしまいます。そこで本番では、人ごとに違う文字(ソルト)を混ぜ、わざと計算に時間がかかる専用の方法(Argon2 や bcrypt)を使います。上の SHA-256 は、仕組みを見るための見本です。</p>`;
  const go = async () => { const v = $("#zw").value; try { const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(v)); if ($("#zw") && $("#zw").value === v) $("#zo").textContent = [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,"0")).join("") } catch (x) { if ($("#zo")) $("#zo").textContent = "このブラウザでは計算を試せません。下の説明を読んでください。" } };
  $("#zw").oninput = go; go() },
/* 7: 漫画とゲーム */
we27(e) {
  const m = byId("we2");
  const draw = lit => { e.innerHTML = `<div class="manga"><div>${sprite(m)}<p>「ワシは動かんゾウ。HTMLだけの画面は、絵と同じじゃ」</p></div><div><p>「押されたら教えて」と頼んでおく。この<b>きっかけ</b>がイベント。</p><button id="zpush">鼻を押す</button></div><div class="${lit?"lit":""}"><p>${lit?"押された！ 頼まれた<b>仕事</b>を始める。これが関数。":"……まだ誰も押していない。"}</p></div><div class="${lit?"lit":""}">${sprite(m)}<p>${lit?"「動いたゾウ！」<b>画面が変わった</b>。これがDOMの書きかえ。":"「……」"}</p></div></div>${lit?`<p>きっかけ → 仕事 → 画面が変わる。今の漫画も、この3行で動いています。</p><pre class="zcode"><span>button.addEventListener("click", () =&gt; {</span><span>  zou.textContent = "動いたゾウ！";</span><span>});</span></pre>`:""}`;
    $("#zpush").onclick = () => { draw(true); $("#zpush").focus() } };
  draw(false) },
/* 6: 先に結果を見せる */
we36(e) {
  let n = [2,0], cut = false;
  const F = ["りんご","みかん"];
  const draw = foc => { e.innerHTML = `<p>完成品はこれです。まず触ってください。</p><div class="app ${cut?"cut":""}"><div class="part"><b>果物かご</b><small>部品1: 題名</small></div>${F.map((f,i)=>`<div class="part"><span>${f} <b>${n[i]}</b>個</span><span class="row"><button data-m="${i}" aria-label="${f}を減らす">−</button><button data-p="${i}" aria-label="${f}を増やす">＋</button></span><small>部品2: 果物の行(同じ部品を使い回し)</small></div>`).join("")}<div class="part"><b>合計 ${n[0]+n[1]}個</b><small>部品3: 合計</small></div></div><div class="row"><button id="zcut" aria-pressed="${cut}">部品の境目を見せる</button></div>
<p>覚えておく数字(<b>state</b>)は「りんご ${n[0]}、みかん ${n[1]}」の2つだけ。合計は覚えず、毎回計算しています。</p><p>ボタンで state が変わると、React がその数字に合わせて画面を描き直します。だから「合計の文字も書きかえて」とは、どこにも書きません。</p><p><b>逆にたどると、作る順番はこうです。</b></p><ol><li>題名と果物の行を、動かない見た目だけで作る。</li><li>果物の行を部品にして、名前を渡す(props)。</li><li>個数を state にして、ボタンで増減させる。</li><li>合計を計算して出す。公開する。</li></ol>`;
    e.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { n[+b.dataset.p]++; draw(`[data-p="${b.dataset.p}"]`) });
    e.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { n[+b.dataset.m] = Math.max(0,n[+b.dataset.m]-1); draw(`[data-m="${b.dataset.m}"]`) });
    $("#zcut").onclick = () => { cut = !cut; draw("#zcut") }; if (foc) $(foc).focus() };
  draw() },
ds25(e) {
  e.innerHTML = `<p>5人のおこづかいです。Eさんだけを動かして、2つの「真ん中」がどう変わるか比べてください。</p><label for="zr">Eさんの金額</label><input type="range" id="zr" min="1500" max="50000" step="500" value="1500"><div id="zg2" class="zf"></div><table><tr><th></th><th>平均</th><th>中央値</th></tr><tr><th>出し方</th><td>全部足して、人数で割る</td><td>小さい順に並べて、真ん中の人を見る</td></tr><tr><th>飛び抜けた値</th><td>大きく引っぱられる</td><td>ほとんど動かない</td></tr><tr><th>向いている時</th><td>値のばらつきが小さい、合計も知りたい</td><td>年収や家賃のように、飛び抜けた値がある</td></tr></table>`;
  const draw = () => { const v = [800,1000,1200,1500,+$("#zr").value], mean = v.reduce((a,b)=>a+b)/5, med = [...v].sort((a,b)=>a-b)[2], mx = Math.max(...v);
    $("#zg2").innerHTML = v.map((x,i)=>`<div class="zrow"><span>${"ABCDE"[i]}さん</span><u style="width:${x/mx*100}%"></u><span>${x.toLocaleString()}円</span></div>`).join("") + [["平均",mean],["中央値",med]].map(x=>`<div class="zrow g"><b>${x[0]}</b><u style="width:${x[1]/mx*100}%"></u><b>${Math.round(x[1]).toLocaleString()}円</b></div>`).join("") + `<p>${mean > 1500 ? "平均より多くもらっているのは、Eさんだけになりました。「みんな平均これくらい」と言うと、うそっぽくなります。" : "今は平均と中央値が近く、どちらを使っても感じは変わりません。"}</p>` };
  $("#zr").oninput = draw; draw() }
};

window.RQZ = {HELP, MON, byId, sprite, esc, $};

/* ---------- 画面の切り替え ---------- */
load();
const pages = {review:[document.getElementById("steps"), document.getElementById("view")]};
function route() {
  const h = location.hash.slice(1), on = h === "zukan" || h.startsWith("zukan-");
  pages.review.forEach(x => x.hidden = on); root.hidden = !on;
  document.querySelectorAll(".tabs a").forEach(a => { if ((a.hash === "#zukan") === on) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current") });
  if (on) { const m = byId(h.slice(6)); m ? detail(m) : list() }
  scrollTo(0,0);
}
addEventListener("hashchange", route); addEventListener("DOMContentLoaded", route);
}
