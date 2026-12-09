/**
 * 共通テスト実戦演習 ＆ LegoSuite 全マシマシ統合モジュール
 * 対象: （5章体験型）ねこ検疫所と要塞オフィス_情報セキュリティ
 */
(function initCh5SecuritySuite() {
    if (typeof LegoSuite === 'undefined') return;

    const sound = (typeof LegoSoundEngine !== 'undefined') ? new LegoSoundEngine() : null;
    const APP_ID = 'ch5-security';
    const PASSCODE = '感染したらまず光速でLANケーブルを引っこ抜け';

    let suiteScore = 0;
    const syncStampIfReady = () => {
        if (typeof LegoUI !== 'undefined' && LegoUI.recordStamp) {
            LegoUI.recordStamp(APP_ID, {
                title: 'ねこ検疫所と要塞オフィス_情報セキュリティ',
                chapter: 5,
                charName: '検疫ねこミケ博士＆要塞番犬シバ隊長',
                bestScore: Math.max(1800, suiteScore),
                rank: suiteScore >= 2400 ? 'SSS' : 'AAA',
                passcode: PASSCODE
            });
        }
    };

    const suite = LegoSuite.create({
        appId: APP_ID,
        appTitle: 'ねこ検疫所と要塞オフィス_情報セキュリティ',
        chapter: 5,
        unitTitle: '情報セキュリティCIA・マルウェア・FWルール表＆DMZ',
        charName: '検疫ねこミケ博士＆番犬シバ隊長',
        mascotSrc: './quarantine_cat.png',
        mascotQuote: '感染PCは即LAN切断！FWのルール表は上から順に宛先IPとプロトコルを照合するニャ！',
        passcode: PASSCODE,
        sound,
        getScore: () => suiteScore,
        addScore: (pts) => {
            suiteScore += pts;
            if (suiteScore >= 1200) syncStampIfReady();
        },
        onMiss: () => {},
        jobLadder: [
            { minScore: 0, title: '研修警備ねこ' },
            { minScore: 1000, title: 'マルウェア検疫主任' },
            { minScore: 2200, title: 'DMZ要塞設計官' },
            { minScore: 3400, title: 'CISO最高警備シバ' }
        ],
        cramFormulas: [
            { head: 'CIA 3要素（2026本試験）', body: '機密性(C:漏洩防止) / 完全性(I:改ざん防止) / 可用性(A:バックアップ・二重化で止めない!)' },
            { head: 'マルウェア3大分類', body: 'ウイルス(宿主ファイルへ寄生) / ワーム(単体でネット自己増殖) / トロイの木馬(無害装い潜伏)' },
            { head: 'FW(パケットフィルタリング)', body: 'ヘッダのIP・ポート・プロトコルで許可/拒否を判定（※無線LANの盗聴防止はWPA3暗号化!）' },
            { head: 'DMZ（非武装地帯）', body: '公開Webサーバ等を社内LANから隔離した緩衝地帯に置き、侵入時の社内被害を遮断！' }
        ],
        diagnoseMistake: (q) => {
            if (['ア', 'イ', 'ウ'].includes(q.label)) {
                return { id: 'cia_mix', name: 'CIA3要素とりちがえ症', tip: 'バックアップ＝止まっても復旧できる「可用性」！暗号化＝機密性、改ざん防止＝完全性！' };
            }
            if (['エ', 'オ'].includes(q.label)) {
                return { id: 'malware_mix', name: 'ワーム⇔トロイの木馬混同病', tip: '自己増殖しない無害ソフト偽装＝トロイの木馬、単体で勝手に拡散＝ワーム！' };
            }
            return { id: 'fw_dmz', name: 'FWルール表＆DMZ読み落とし症', tip: 'ルール表の「送信元・宛先IP・プロトコル」の3条件が一致する行の許可/拒否を確認！' };
        },
        problemSets: [
            {
                shortName: '類題1（基本）：情報セキュリティCIA ＆ マルウェア3種・初動対応',
                badge: 'CIA＆マルウェア3種比較表・感染初動図（全7空欄）',
                rescueSteps: [
                    { head: 'STEP 1：2026本試験のCIA問題', body: 'データのバックアップは障害から復旧し利用可能に保つ<b>可用性</b>を高める対策！' },
                    { head: 'STEP 2：マルウェア3分類', body: '他ファイル寄生＝<b>ウイルス</b>、単独でネット拡散＝<b>ワーム</b>、自己増殖せず無害偽装＝<b>トロイの木馬</b>！' },
                    { head: 'STEP 3：感染時の最優先初動', body: 'ワーム等の二次感染を防ぐため、まず<b>ネットワーク（LANケーブル/Wi-Fi）から隔離切断</b>！' }
                ],
                passageHtml: `
                    <p class="ls-passage-text">
                        情報セキュリティの3大要素（CIA）は<strong>表1</strong>のとおりである。許可された人だけが閲覧できるよう暗号化やアクセス制限で守る性質を <span class="ls-blank-chip" id="ls-chip-0">ア</span>、データが改ざん・破損されず正確さを保つ性質を <span class="ls-blank-chip" id="ls-chip-1">イ</span>、そして災害や障害時でもバックアップ等により必要なときにシステムを使い続けられる性質を <span class="ls-blank-chip" id="ls-chip-2">ウ</span> という。
                    </p>

                    <div class="ls-figure-box">
                        <div class="ls-figure-title">🔬 図1：検疫所の分類ボード（表1：CIA 3要素 ＆ 表2：マルウェア3分類）</div>
                        <div class="ls-img-figure">
                            <img src="./quarantine_cat.png" alt="検疫ねこミケ博士" class="ls-img-thumb">
                            <div style="flex:1;min-width:210px;">
                                <table class="ls-table">
                                    <thead><tr><th>要素</th><th>意味</th><th>代表的な対策</th></tr></thead>
                                    <tbody>
                                        <tr><td class="hl-blank">［ア］(C)</td><td>許可者以外に見せない</td><td>暗号化・ID/パスワード</td></tr>
                                        <tr><td class="hl-blank">［イ］(I)</td><td>正確で改ざんされない</td><td>デジタル署名・ハッシュ</td></tr>
                                        <tr><td class="hl-blank">［ウ］(A)</td><td>必要なとき常に使える</td><td>バックアップ・冗長化</td></tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <table class="ls-table" style="margin-top:8px;">
                            <thead><tr><th>マルウェア種別</th><th>自己増殖</th><th>宿主ファイル</th><th>主な手口</th></tr></thead>
                            <tbody>
                                <tr><td>コンピュータウイルス</td><td>あり</td><td>必要（寄生）</td><td>既存プログラムに感染して増殖</td></tr>
                                <tr><td class="hl-blank">［エ］</td><td>あり</td><td>不要（単体）</td><td>ネットワーク経由で自動で他PCへ拡散</td></tr>
                                <tr><td class="hl-blank">［オ］</td><td>なし</td><td>不要</td><td>便利な無料アプリ等を装って侵入・裏口作成</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <p class="ls-passage-text">
                        <strong>表2</strong>のマルウェアのうち、他のファイルに寄生せず単体でネットワーク上を自己増殖しながら拡散するものを <span class="ls-blank-chip" id="ls-chip-3">エ</span> といい、自己増殖はしないが無害で便利なソフトを装って侵入し情報窃取や遠隔操作を行うものを <span class="ls-blank-chip" id="ls-chip-4">オ</span> という。また、データを暗号化して身代金を要求するマルウェアを <span class="ls-blank-chip" id="ls-chip-5">カ</span> という。なお、社内PCが感染した疑いがあるときの最優先の初動対応は <span class="ls-blank-chip" id="ls-chip-6">キ</span> ことである。
                    </p>
                `,
                blanks: [
                    { label: 'ア', title: '空欄［ア］：許可された人だけが情報へアクセスできる性質（表1 C）', opts: ['機密性', '完全性', '可用性', '真正性'], ans: 0, hint: 'Confidentiality の頭文字C！秘密を守る性質！', exp: '情報漏洩を防ぎ許可者のみ閲覧可能にする性質が<strong>機密性</strong>です。' },
                    { label: 'イ', title: '空欄［イ］：情報が改ざん・破壊されず正確・最新に保たれる性質（表1 I）', opts: ['完全性', '機密性', '可用性', '否認防止'], ans: 0, hint: 'Integrity の頭文字I！データが欠けず改ざんされず「完全」な状態！', exp: 'データの正確性・非改ざんを保つ性質が<strong>完全性</strong>です。' },
                    { label: 'ウ', title: '空欄［ウ］：バックアップ等で障害時にも必要なとき利用できる性質（表1 A・2026本試験）', opts: ['可用性', '機密性', '完全性', '責任追跡性'], ans: 0, hint: 'Availability の頭文字A！2026本試験で「バックアップ＝可用性」がそのまま出題！', exp: '必要なときにいつでもシステム・データを使える性質が<strong>可用性</strong>です。' },
                    { label: 'エ', title: '空欄［エ］：宿主不要で単体動作しネットワーク越しに自己増殖するマルウェア（表2）', opts: ['ワーム', 'トロイの木馬', 'スパイウェア', 'アドウェア'], ans: 0, hint: '虫（Worm）のようにネットワークを這い回って勝手に増殖するよ！', exp: '単体でネットワーク経由の自己増殖を行うマルウェアが<strong>ワーム</strong>です。' },
                    { label: 'オ', title: '空欄［オ］：自己増殖せず便利なアプリを装って侵入し裏口を作るマルウェア（表2）', opts: ['トロイの木馬', 'ワーム', 'ランサムウェア', 'キーロガー'], ans: 0, hint: 'ギリシャ神話で贈り物に見せかけて城内へ侵入した木馬が由来！', exp: '無害なソフトを装い侵入して不正活動を行うのが<strong>トロイの木馬</strong>です。' },
                    { label: 'カ', title: '空欄［カ］：ファイルを勝手に暗号化し復元と引き換えに身代金を要求するマルウェア', opts: ['ランサムウェア', 'スパイウェア', 'ボットネット', 'ルートキット'], ans: 0, hint: '英語の Ransom（身代金）＋ Software の造語！', exp: 'データ人質・身代金要求型マルウェアが<strong>ランサムウェア</strong>です。' },
                    { label: 'キ', title: '空欄［キ］：社内PCのマルウェア感染が疑われたときの最優先の初動対応', opts: ['LANケーブル切断・Wi-Fiオフで隔離する', '全社員へ検証用ファイルをメール転送する', 'ファイアウォール設定をすべて無効化する', 'パスワードを全員共通の簡単な文字へ変える'], ans: 0, hint: '社内LAN全体への二次感染と情報流出を即座に止める物理隔離！', exp: 'まず<strong>LANケーブル切断・Wi-Fiオフで隔離する</strong>ことで二次感染や外部流出を防ぎます。' }
                ]
            },
            {
                shortName: '類題2（応用）：ファイアウォール設定表判定 ＆ DMZ要塞設計（2025進研模試型）',
                badge: 'DMZネットワーク構成図SVG・FWフィルタリング設定表（全6空欄）',
                rescueSteps: [
                    { head: 'STEP 1：DMZ（非武装地帯）の役割', body: '図1のとおり外部公開の<b>Webサーバ</b>を隔離エリア(DMZ)へ配置し、乗っ取られても社内LANへ直結させない！' },
                    { head: 'STEP 2：2025進研模試型 FWルール表', body: '表1で「送信元」「宛先IP」「プロトコル」を1列ずつ照合！203.0.113.10 宛ての HTTP(80) は<b>拒否</b>、HTTPS(443) は<b>許可</b>！' },
                    { head: 'STEP 3：FWの限界（2026本試験罠）', body: 'ファイアウォールは「通信の許可/拒否」担当！無線LAN電波の盗聴を防ぐのは<b>WPA3等の暗号化</b>！' }
                ],
                passageHtml: `
                    <p class="ls-passage-text">
                        <strong>図1</strong>は、株式会社ネコソフトの要塞ネットワーク構成である。外部インターネットと社内LANの境界に設置し、パケットのヘッダ情報（IPアドレスやポート番号・プロトコル）に基づいて通信の許可・拒否を制御する仕組みを <span class="ls-blank-chip" id="ls-chip-0">ア</span> という。また、外部からアクセスされる公開Webサーバを社内LANから隔離して配置する中間領域を <span class="ls-blank-chip" id="ls-chip-1">イ</span>（非武装地帯）という。
                    </p>

                    <div class="ls-figure-box">
                        <div class="ls-figure-title">🏰 図1：要塞オフィスDMZ構成 ＆ 表1：パケットフィルタリング［ア］設定表</div>
                        <div class="ls-fig-grid2">
                            <div class="ls-fig-sub">
                                <div class="ls-fig-cap">図1：外部 ⇄ ［ア］⇄ ［イ］/ 社内LAN</div>
                                <svg class="ls-svg-light" viewBox="0 0 265 130" aria-label="DMZとファイアウォール構成">
                                    <rect x="6" y="42" width="52" height="44" rx="6" fill="#fee2e2" stroke="#dc2626"/>
                                    <text x="32" y="61" text-anchor="middle" font-size="8.5" font-weight="800" fill="#991b1b">外部</text>
                                    <text x="32" y="74" text-anchor="middle" font-size="7.5" font-weight="700" fill="#dc2626">ネット</text>
                                    <rect x="76" y="22" width="56" height="84" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                                    <text x="104" y="56" text-anchor="middle" font-size="8.5" font-weight="800" fill="#92400e">［ア］</text>
                                    <text x="104" y="70" text-anchor="middle" font-size="7.5" font-weight="700" fill="#b45309">関所検問</text>
                                    <rect x="152" y="10" width="106" height="48" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
                                    <text x="205" y="25" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0369a1">［イ］(公開エリア)</text>
                                    <text x="205" y="38" text-anchor="middle" font-size="7.5" font-weight="800" fill="#1e3a8a">Webサーバ</text>
                                    <text x="205" y="50" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0284c7">203.0.113.10</text>
                                    <rect x="152" y="70" width="106" height="48" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
                                    <text x="205" y="86" text-anchor="middle" font-size="8.5" font-weight="800" fill="#14532d">社内LAN(極秘)</text>
                                    <text x="205" y="100" text-anchor="middle" font-size="7.5" font-weight="800" fill="#166534">顧客DBサーバ</text>
                                    <text x="205" y="112" text-anchor="middle" font-size="7.5" font-weight="700" fill="#15803d">192.168.1.50</text>
                                    <line x1="58" y1="64" x2="76" y2="64" stroke="#dc2626" stroke-width="2"/>
                                    <line x1="132" y1="42" x2="152" y2="34" stroke="#0284c7" stroke-width="2"/>
                                    <line x1="132" y1="84" x2="152" y2="94" stroke="#16a34a" stroke-width="2"/>
                                </svg>
                            </div>
                            <div class="ls-fig-sub">
                                <div class="ls-fig-cap">表1：［ア］フィルタリング設定（上から照合）</div>
                                <table class="ls-table">
                                    <thead><tr><th>番</th><th>送信元</th><th>宛先IP</th><th>規約</th><th>動作</th></tr></thead>
                                    <tbody>
                                        <tr><td>1</td><td>外部</td><td>203.0.113.10</td><td>HTTPS</td><td style="color:#4ade80;font-weight:900;">許可</td></tr>
                                        <tr><td>2</td><td>外部</td><td>203.0.113.10</td><td>HTTP</td><td style="color:#fda4af;font-weight:900;">拒否</td></tr>
                                        <tr><td>3</td><td>外部</td><td>192.168.1.50</td><td>すべて</td><td style="color:#fda4af;font-weight:900;">拒否</td></tr>
                                        <tr><td>4</td><td>社内</td><td>外部すべて</td><td>HTTPS</td><td style="color:#4ade80;font-weight:900;">許可</td></tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <p class="ls-passage-text">
                        <strong>表1</strong>の設定のもとで、外部のユーザがDNSで得たIPアドレス <code>203.0.113.10</code> へ暗号化なしの <code>HTTP</code> で接続を試みた場合、項番 <span class="ls-blank-chip" id="ls-chip-2">ウ</span> に一致するため通信は <span class="ls-blank-chip" id="ls-chip-3">エ</span> される。一方、外部から <code>HTTPS</code> で <code>203.0.113.10</code> へアクセスした場合は許可される。なお、<strong>図1</strong>のファイアウォールを導入しただけでは「無線LANの電波を直接盗聴される被害」は防げないため、無線LANの盗聴防止には <span class="ls-blank-chip" id="ls-chip-4">オ</span> を設定する必要がある。また、組織全体で情報資産を守る基本方針・対策基準・実施手順を定めた規程を <span class="ls-blank-chip" id="ls-chip-5">カ</span> という。
                    </p>
                `,
                blanks: [
                    { label: 'ア', title: '空欄［ア］：ヘッダ情報に基づき通信の許可・拒否を制御する防御装置（図1）', opts: ['ファイアウォール', 'ハブ', 'DNSサーバ', 'リピータ'], ans: 0, hint: '社内と外部の境界に立てる「防火壁（Firewall）」！', exp: '不正通信を遮断し許可通信のみ通す境界防御装置が<strong>ファイアウォール</strong>です。' },
                    { label: 'イ', title: '空欄［イ］：公開Webサーバを社内LANから隔離して置く非武装地帯（図1）', opts: ['DMZ', 'VPN', 'DNS', 'URL'], ans: 0, hint: 'DeMilitarized Zone の略称3文字！', exp: '外部公開サーバを隔離配置して社内LAN被害を防ぐ緩衝領域が <strong>DMZ</strong> です。' },
                    { label: 'ウ', title: '空欄［ウ］：外部から 203.0.113.10 へ HTTP でアクセスしたとき一致する表1の項番', opts: ['2', '1', '3', '4'], ans: 0, hint: '表1で「送信元＝外部」「宛先＝203.0.113.10」「規約＝HTTP」の行を探そう！', exp: '宛先 203.0.113.10 かつ HTTP に一致するのは表1の項番 <strong>2</strong> です。' },
                    { label: 'エ', title: '空欄［エ］：表1の項番2に一致したHTTP通信に対するファイアウォールの動作', opts: ['拒否', '許可', '暗号化', '転送'], ans: 0, hint: '表1の項番2の「動作」列を確認しよう！（2025進研模試と同じ判定！）', exp: '項番2の動作は<strong>拒否</strong>（HTTPSのみ許可して安全な暗号化接続へ誘導）です。' },
                    { label: 'オ', title: '空欄［オ］：無線LAN電波の盗聴を防ぐために必要な暗号化規格（2026本試験）', opts: ['WPA3などの暗号化', 'LANケーブルの二重化', 'ディスプレイ輝度低下', 'ハブの台数追加'], ans: 0, hint: 'Wi-Fi電波そのものを暗号化して第三者に読めなくする規格！', exp: '無線LANの盗聴防止にはファイアウォールではなく <strong>WPA3などの暗号化</strong> が必要です。' },
                    { label: 'カ', title: '空欄［カ］：組織全体で情報セキュリティ対策を進めるための基本方針・基準・手順', opts: ['情報セキュリティポリシー', 'ソフトウェアライセンス', 'ネットワークトポロジ', 'プロトコルスタック'], ans: 0, hint: '基本方針・対策基準・実施手順の3階層で構成される社内ルール！', exp: '組織の情報資産を守る統一規程を<strong>情報セキュリティポリシー</strong>といいます。' }
                ]
            }
        ],
        redPenCases: [
            {
                id: 'sec-rp1', tab: '答案1：FWでWi-Fi盗聴防止？', student: '🐕 早とちり番犬シバの答案',
                intro: '2026年共通テスト本試験の超定番ひっかけそのままの勘違い答案だ！<strong>間違い箇所をタップ</strong>せよ！',
                segments: [
                    { text: '保有するデータを定期バックアップしておくことで「可用性」を高めることができるワン。', isWrong: false },
                    { text: 'ファイアウォールを設置すれば、無線LANの電波を第三者に盗聴されるのも完全に防げるワン！', isWrong: true },
                    { text: '無線LANの盗聴防止には、WPA3などの無線暗号化方式を設定する必要があるワン。', isWrong: false }
                ],
                tsukkomiPrompt: '🖍️ 2026本試験のひっかけを完全論破せよ！',
                tsukkomiOpts: [
                    'ファイアウォールは通信の許可/拒否担当！無線LANの盗聴防止はWPA3等の暗号化だ！',
                    'ファイアウォールはバックアップ装置なので可用性だけを高める仕組みだ！',
                    '無線LANの電波は暗号化しなくても壁の外へ漏れないので安全だ！'
                ],
                tsukkomiAns: 0,
                diag: { id: 'fw_dmz', name: 'ファイアウォール万能誤解病', tip: 'FW＝IP/ポートでの通信遮断、無線盗聴防止＝WPA3等の暗号化！' },
                exp: '2026本試験そのままの罠！FWは通信の関所であり、<strong>無線LANの盗聴防止にはWPA3等の暗号化</strong>が必要です。'
            },
            {
                id: 'sec-rp2', tab: '答案2：トロイの木馬＝自己増殖？', student: '🔬 寝ぼけミケ博士の答案',
                intro: 'ワームとトロイの木馬の特徴が入れ替わっている！<strong>間違い箇所をタップ</strong>せよ！',
                segments: [
                    { text: 'コンピュータウイルスは他のプログラムファイルに寄生して増殖するニャ。', isWrong: false },
                    { text: 'トロイの木馬は宿主ファイルなしでネットワーク上を自動的に自己増殖し続けるニャ！', isWrong: true },
                    { text: '無害なゲームやツールを装ってユーザに実行させ、裏で侵入するのがトロイの木馬だニャ。', isWrong: false }
                ],
                tsukkomiPrompt: '🖍️ 自己増殖するマルウェア名を正しく直せ！',
                tsukkomiOpts: [
                    '単体でネットワーク自己増殖するのは「ワーム」！トロイの木馬は自己増殖しない！',
                    '自己増殖しないのが「ウイルス」で、無害偽装するのが「ファイアウォール」だ！',
                    'トロイの木馬は必ずLANケーブルを物理的に切断してくるマルウェアだ！'
                ],
                tsukkomiAns: 0,
                diag: { id: 'malware_mix', name: 'ワーム⇔トロイの木馬混同病', tip: '単体自己増殖＝ワーム ／ 自己増殖なし・無害偽装＝トロイの木馬！' },
                exp: '単体で自動拡散するのは<strong>ワーム</strong>！<strong>トロイの木馬</strong>は自己増殖せず無害ソフトを装います。'
            },
            {
                id: 'sec-rp3', tab: '答案3：バックアップ＝機密性？', student: '🐱 うっかり警備猫の答案',
                intro: 'CIA3要素と対策の結び付きがズレている！<strong>間違い箇所をタップ</strong>せよ！',
                segments: [
                    { text: '情報セキュリティのCIAは機密性・完全性・可用性の3要素から成るニャ。', isWrong: false },
                    { text: 'データを毎日バックアップしておけば、第三者に盗み見られない「機密性」が高まるニャ！', isWrong: true },
                    { text: 'バックアップは障害や削除から復旧して使い続けられる「可用性」を高める対策だニャ。', isWrong: false }
                ],
                tsukkomiPrompt: '🖍️ バックアップが守るCIA要素を正しく指摘せよ！',
                tsukkomiOpts: [
                    'バックアップが高めるのは「可用性」！機密性を高めるには暗号化やアクセス制御だ！',
                    'バックアップはデータを暗号化して消すので「完全性」だけを高める！',
                    'バックアップを増やすほど情報漏洩リスクがゼロになって機密性が100%になる！'
                ],
                tsukkomiAns: 0,
                diag: { id: 'cia_mix', name: 'CIA3要素とりちがえ症', tip: 'バックアップ・二重化＝可用性(A)、暗号化＝機密性(C)、署名＝完全性(I)！' },
                exp: '2026本試験でも出題！バックアップは障害復旧で業務を止めない<strong>可用性(A)</strong>の対策です。'
            }
        ],
        generateSpeedQ: () => {
            const pool = [
                { tag: 'CIA', text: '定期バックアップや機器の冗長化で高まるCIA要素は？', o: ['可用性(A)', '機密性(C)', '完全性(I)', '匿名性'], a: 0 },
                { tag: 'CIA', text: '暗号化やパスワード管理で漏洩を防ぎ高めるCIA要素は？', o: ['機密性(C)', '可用性(A)', '完全性(I)', '拡張性'], a: 0 },
                { tag: 'マルウェア', text: '宿主不要でネットワーク越しに自己増殖するマルウェアは？', o: ['ワーム', 'トロイの木馬', 'ウイルス', 'スパイウェア'], a: 0 },
                { tag: 'マルウェア', text: '無害なソフトを装って侵入し自己増殖しないマルウェアは？', o: ['トロイの木馬', 'ワーム', 'ウイルス', 'マクロ'], a: 0 },
                { tag: 'マルウェア', text: 'ファイルを暗号化して身代金を要求するマルウェアは？', o: ['ランサムウェア', 'アドウェア', 'ボット', 'ワーム'], a: 0 },
                { tag: '防御', text: '外部公開Webサーバを社内LANから隔離配置する領域は？', o: ['DMZ', 'DNS', 'VPN', 'ARP'], a: 0 },
                { tag: '防御', text: 'IPやプロトコル等のヘッダ情報で通信を許可/拒否する装置は？', o: ['ファイアウォール', 'ハブ', 'アクセスポイント', 'リピータ'], a: 0 }
            ];
            const p = pool[Math.floor(Math.random() * pool.length)];
            const ansTxt = p.o[p.a];
            const sh = [...p.o].sort(() => Math.random() - 0.5);
            return { tag: p.tag, text: p.text, opts: sh, ans: sh.indexOf(ansTxt) };
        },
        projectorQuestions: [
            { badge: 'LIVE Q1 // 2026本試験', q: 'データの定期バックアップによって主に高められる情報セキュリティの要素は？', choices: ['① 機密性', '② 完全性', '③ 可用性', '④ 真正性'], ans: 2, exp: '障害やランサムウェア被害から復旧し使い続けられる「可用性」！' },
            { badge: 'LIVE Q2 // 2026本試験罠', q: '無線LANの通信内容が電波経由で盗聴されるのを防ぐ適切な対策は？', choices: ['① ファイアウォール設置', '② WPA3などの暗号化設定', '③ ハブの交換', '④ 画面ロック短縮'], ans: 1, exp: 'FWは通信経路の関所！電波の盗聴防止はWPA3等の無線暗号化！' },
            { badge: 'LIVE Q3 // マルウェア3種', q: '自己増殖はしないが、便利な無料アプリを装って侵入するマルウェアは？', choices: ['① ウイルス', '② ワーム', '③ トロイの木馬', '④ ルータ'], ans: 2, exp: '宿主寄生＝ウイルス、単体自己増殖＝ワーム、無害偽装・増殖なし＝トロイの木馬！' },
            { badge: 'LIVE Q4 // DMZ要塞', q: '外部に公開するWebサーバを社内LANと切り離して配置する緩衝地帯は？', choices: ['① DMZ', '② DHCP', '③ DNS', '④ NAPT'], ans: 0, exp: '万一Webサーバが侵害されても社内LANへ波及させないDMZ（非武装地帯）！' },
            { badge: 'LIVE Q5 // 初動対応', q: '社内PCがマルウェアに感染した疑いがあるとき、まず最優先すべき行動は？', choices: ['① 再起動を繰り返す', '② LANケーブル切断・Wi-Fiオフで隔離', '③ 全社員にファイル共有', '④ バックアップを消す'], ans: 1, exp: '二次感染・情報流出を防ぐため即座にネットワークから物理隔離！' }
        ]
    });

    window.appExamSuite = suite;
    const bindBtns = () => {
        document.getElementById('btn-suite-mock')?.addEventListener('click', () => suite.openMock());
        document.getElementById('btn-suite-hub')?.addEventListener('click', () => suite.openHub());
        document.querySelectorAll('[data-suite-open="mock"]').forEach((b) => b.addEventListener('click', () => suite.openMock()));
        document.querySelectorAll('[data-suite-open="hub"]').forEach((b) => b.addEventListener('click', () => suite.openHub()));
    };
    if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', bindBtns);
    else bindBtns();
})();
