# 大人の出会い手帖 — 完全無料公開・広告提携・自動点検セットアップ
最終更新：2026-11-07

## まず確認
- **新サイトはまだ公開していません。** ZIP内のHTMLとPython・GitHub Actionsを用意した段階です。
- 個人情報・口座番号・APIキーをGitHubの公開リポジトリに入れないでください。
- 運営者情報・連絡先・プライバシーの記載内容を実態に合わせて編集してください。特に `about.html` `contact.html` `policy.html` を公開前に確認してください。
- 画像・映像による露骨な性描写は掲載していません。サイトは18歳以上向けの情報比較・安全ガイドです。
- 年齢ゲートは「自己申告」であり、第三者サービスの法的な本人確認・年齢確認の代わりになりません。

## 1. GitHubに新しいリポジトリを作る
1. GitHubで `otona-deai-guide` など新サイト専用の**別リポジトリ**を作る。既存の `affiliate-auto-site` と混ぜない。
2. ZIPを解凍し、**中身**をリポジトリの最上位にアップロードする。`index.html` と `assets` と `.github/workflows` がルートに来るようにする。
3. GitHubのファイル一覧で `index.html` があることを確認する。

## 2. Cloudflare Pagesで無料公開する
1. Cloudflareダッシュボード → Workers & Pages → アプリケーションを作成。
2. Pagesの **Gitリポジトリからインポート** を選択する（画面が異なる場合は「レガシーのPagesワークフロー」へのリンクを探す）。
3. 新しい `otona-deai-guide` リポジトリを選択する。
4. `Production branch: main` / `Framework preset: None` / `Build command: 空欄` / `Build output directory: .`。
5. 保存・デプロイ後に `*.pages.dev` の公開URLを確認する。

## 3. ASP選定（2026-11-07確認）
- **DMMアフィリエイト**（https://affiliate.dmm.com/）：成人向けサイトも条件付きで登録可能、年会費等無料。一般のマッチング案件とは異なる場合があるため、記事の目的に合う商品・案件のみ掲載。
  公式説明: https://support.dmm.com/affiliate/article/44095
- **バナーブリッジ**（https://www.bannerbridge.net/）：マッチング・出会い関連の広告例あり。ただし2026-10-23から**新規パートナー登録受付停止**のお知らせあり。現状の再開は未確認。登録可能な状態か必ず公式で再確認。
  公式告知一覧: https://www.bannerbridge.net/info/
- **A8.net**：アダルトサイトの登録・アダルト広告を規約で禁止。新サイトにA8広告を混在させない。
  公式規約: https://www.a8.net/compliance/prohibited-matter.php
- 実際の広告候補は `ops/広告候補一覧.csv` 参照。これらはあくまで候補で、現在掲載できると保証されたものではない。

## 4. 掲載前に必ずやること
- 新しい公開URLでASPにサイトを登録し、各広告主と個別に提携する。
- 成果条件、否認条件、利用規約、年齢条件、掲載可能な媒体種別、PR表示、個人情報の取り扱いを確認する。
- ASPが提供する**正規広告コードを改変しない**で、該当する `*.html` の `PR枠` を置き換える。架空のトラッキングURLは使用しない。
- 広告掲載ページURLの提出が必要なASPでは、公開後にそのURLを提出する。
- 最初に `compare.html` と `choose.html` のPR枠を実装するのが運用しやすい。
- 無料・料金、年齢制限、本人確認、割引・キャンペーンは記載前に公式ページで確認する。

## 5. 自動点検（追加費用0円 / GitHubの無料枠内）
- `.github/workflows/weekly-audit.yml` が**毎週月曜08:35頃（日本時間）**に `ops/site_audit.py` を実行します。GitHub側で時間の遅延や実行停止が起こる場合があります。
- Actions → Weekly Site Audit → Run workflow で手動実行できます。
- 結果は Actions の該当実行ページの Artifacts に `weekly-site-audit` として保存されます。
- GitHub リポジトリの Settings → Secrets and variables → Actions → Variables で `SITE_URL` を公開URLに設定するとレポートに表示できます（任意）。
- **この点検はAI記事自動生成ではありません。** HTML内部リンク・meta・広告表示の構造などを検査する簡易プログラムです。広告主側の案件終了や収益データを自動取得する機能は未搭載です。
- 毎日実行したい場合はcronを `'35 23 * * *'` に変更（JST08:35頃）。

## 6. ASP管理について
銀行口座情報・管理画面の個人情報はチャットやリポジトリに貼らず、ASPの管理画面へ直接入力してください。広告主との提携が承認されるまでは「広告枠準備中」のままにします。
