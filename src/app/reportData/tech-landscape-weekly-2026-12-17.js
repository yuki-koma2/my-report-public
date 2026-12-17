export const report = {
  id: 'tech-landscape-weekly-2026-12-17',
  title: 'テック情勢週次レポート 2026-12-17週',
  category: 'テック情勢',
  articleType: 'weekly',
  articleTypeLabel: '週次最新情報',
  cadence: '週次で自動更新・追加',
  tags: ['AI', 'セキュリティ', 'クラウド', '開発者ツール', 'テック情勢'],
  summary: '2026年12月10日08:00 JSTから12月17日08:00 JSTまでの公開情報をもとに、GPT-6.3 AstraのAPI提供、AIワークロード向けCPU計算契約、フロンティアAIの独立評価方針、AIを悪用する詐欺への対策を整理した週次レポートです。各社の見通し・提言と、提供済み機能・契約発表を区別しています。過去14日への遡及調査は行っていません。',
  publishedAt: '2026-12-17',
  checkedAt: '2026-12-17',
  sources: [
    { title: 'OpenAI: Model Release Notes', url: 'https://help.openai.com/en/articles/9624314-model-release-notes', type: '一次情報', publishedAt: '2026-12-11', checkedAt: '2026-12-17' },
    { title: 'Cloudflare: $8.6+ Billion Agreement with Leading AI Company', url: 'https://www.cloudflare.com/press/press-releases/2026/cloudflare-announces-86-billion-agreement-with-leading-ai-company/', type: '一次情報', publishedAt: '2026-12-14', checkedAt: '2026-12-17' },
    { title: 'Anthropic: Policy principles for embedding independent evaluators in frontier AI companies', url: 'https://www.anthropic.com/news/policy-principles-embedded-evaluators', type: '一次情報（企業提言）', publishedAt: '2026-12-15', checkedAt: '2026-12-17' },
    { title: 'Google: Our latest fraud and scams advisory', url: 'https://blog.google/innovation-and-ai/technology/safety-security/fraud-scams-advisory-december-2026/', type: '一次情報', publishedAt: '2026-12-10', checkedAt: '2026-12-17' },
    { title: 'TechCrunch RSS', url: 'https://techcrunch.com/feed/', type: 'RSS', checkedAt: '2026-12-17' },
    { title: 'Hacker News RSS', url: 'https://news.ycombinator.com/rss', type: 'RSS', checkedAt: '2026-12-17' },
    { title: 'Product Hunt RSS', url: 'https://www.producthunt.com/feed', type: 'RSS', checkedAt: '2026-12-17' },
    { title: 'ProductZine RSS', url: 'https://productzine.jp/rss/new/20/index.xml', type: 'RSS', checkedAt: '2026-12-17', failureType: 'HTTP 403: Forbidden' },
    { title: 'Forrester Blogs RSS', url: 'https://go.forrester.com/blogs/feed/', type: 'RSS', checkedAt: '2026-12-17' },
    { title: 'TechFeed Startup / Innovation', url: 'https://techfeed.io/feeds/categories/Startup%20%2F%20Innovation?userId=667a89b3185e12081e95a7b5', type: 'RSS', checkedAt: '2026-12-17' },
    { title: 'TechFeed Marketing', url: 'https://techfeed.io/feeds/categories/Marketing?userId=667a89b3185e12081e95a7b5', type: 'RSS', checkedAt: '2026-12-17' }
  ],
  highlights: [
    'OpenAIは12月11日、コーディング、分析、調査向けとしてGPT-6.3 AstraをAPIで提供開始した。利用可能なモデルID、対応エンドポイント、料金・上限、管理クラウドでの提供状況は環境ごとに確認が必要である。',
    'Cloudflareは12月14日、米国のAI企業との7年超・86億ドル超の契約を発表した。初期能力は2027年度第2四半期末に全体の約45%、全量は2027年度末までに展開予定であり、将来の供給計画と現時点の提供能力を混同しない。',
    'Anthropicは12月15日、フロンティアAI企業に独立評価者を組み込むための政策原則を公表した。これは法令・共通制度の成立ではなく、アクセス、独立性、公開報告などに関する企業提言である。',
    'Googleは12月10日、AI、偽の顧客サポート番号、なりすましメッセージを使う詐欺傾向を公表した。生成AIを用いる攻撃を、モデル単体の問題ではなく、認証、決済、連絡経路、利用者教育の横断リスクとして扱う必要がある。',
    'ProductZine RSSはHTTP 403で取得できなかった。ほかの主要6入口はHTTP 200を確認した。'
  ],
  lead: {
    title: '今週の判断ポイント',
    body: 'AIの競争軸がモデル能力だけでなく、APIへの移行設計、推論以外のCPU基盤、独立評価、詐欺耐性へ広がっている。今週は、新モデルを採用できるかよりも、切替可能性、使用量・コストの監視、ツール権限、評価証跡、利用者を狙うなりすましへの防御を一続きの運用として設計できているかを確認する局面である。',
    quote: 'AIの本番価値はモデル性能だけでは決まらない。切替、基盤、評価、利用者保護まで運用できることが前提になる。'
  },
  dashboardMetrics: [
    { label: '対象期間', value: '7日', caption: '2026-12-10 08:00 JSTから2026-12-17 08:00 JSTまで。過去14日への遡及調査なし', tone: 'primary' },
    { label: '高優先度', value: '3テーマ', caption: 'モデル採用の切替設計、AIワークロードの基盤契約、AI悪用詐欺への対策', tone: 'high' },
    { label: '提言・予測', value: '2件', caption: 'Cloudflareの展開予定とAnthropicの独立評価原則。提供済み機能・規制とは区別', tone: 'deadline' },
    { label: '取得エラー', value: '1件', caption: 'ProductZine RSSがHTTP 403。ほか6つの主要確認入口はHTTP 200', tone: 'primary' }
  ],
  topicCards: [
    {
      theme: 'AI/LLM/エージェント', title: 'OpenAIはGPT-6.3 AstraをAPIで提供開始',
      summary: 'OpenAIは12月11日、コーディング、分析、調査など要求の高い作業向けとしてGPT-6.3 AstraをAPIで提供開始した。公式リリースノートは、利用時にモデル参照、対応エンドポイント、料金を確認し、管理クラウドの利用者は各クラウドのカタログとデプロイ要件を確認するよう案内している。',
      date: '2026-12-11', sourceTitle: 'OpenAI: Model Release Notes', sourceUrl: 'https://help.openai.com/en/articles/9624314-model-release-notes', sourceType: '一次情報', priority: '高', timing: '新モデルの採用・切替判断前', relevance: 96,
      relatedTags: ['AI', '開発者ツール', 'クラウド'], affected: ['AIプロダクト担当', '開発チーム', 'プラットフォーム・調達担当'],
      change: '新しいモデル世代がAPIで提供され、利用可否をモデル名だけでは判断できない状態になった。',
      importance: 'モデル更新は出力品質だけでなく、対応機能、レート制限、料金、リージョン・管理クラウドでの利用可否、評価結果に影響する。アプリケーション側の固定モデル名や暗黙のフォールバックは、予期しない切替不能やコスト増につながる。',
      implication: '本番採用前に、対象タスク別の評価セット、品質・安全性・遅延・単価の合格条件、ロールバック手順、モデルバージョンと使用量を追えるログを用意する。',
      uncertainty: 'この発表は特定のモデルをすべてのアカウント、地域、管理クラウドで同一条件に利用できると保証するものではない。実際の提供範囲と制限は契約・管理画面・公式モデル参照で確認が必要である。'
    },
    {
      theme: '開発者・インフラ動向', title: 'CloudflareはAI企業との86億ドル超・7年契約を発表',
      summary: 'Cloudflareは12月14日、名称を公表していない米国拠点のAI企業と、CPU計算基盤79億ドル、クラウドサービスのプール型契約7.5億ドル超からなる、7年超・86億ドル超の契約を締結すると発表した。発表によると、初期能力は2027年度第2四半期末に全体の約45%、全量は同年度末までに展開する予定である。',
      date: '2026-12-14', sourceTitle: 'Cloudflare: $8.6+ Billion Agreement with Leading AI Company', sourceUrl: 'https://www.cloudflare.com/press/press-releases/2026/cloudflare-announces-86-billion-agreement-with-leading-ai-company/', sourceType: '一次情報', priority: '高', timing: 'AI基盤の容量・調達・マルチクラウド計画を更新する前', relevance: 91,
      relatedTags: ['AI', 'クラウド', '開発者ツール'], affected: ['インフラ責任者', '調達・財務担当', 'SRE・容量計画担当'],
      change: 'AIワークロードの規模拡大に伴い、GPUだけでなくエージェント実行などを支えるCPU基盤についても、長期かつ大型の供給契約が公表された。',
      importance: '計算資源の容量、ネットワーク、セキュリティ、価格コミットメントは、AIプロダクトの可用性と粗利に直結する。特定社の大型契約は市場全体の供給量・価格を直接証明しないが、調達リードタイムとコミットメントリスクを見直す材料になる。',
      implication: '需要予測をモデル推論だけでなく、ツール呼び出し、ワークフロー実行、データ処理、観測基盤を含めて分解し、予約・従量・代替リージョン・停止条件を契約前に比較する。',
      uncertainty: '契約相手、個別の価格・稼働率、実際の需要、展開時期の達成は本発表から検証できない。Cloudflareの「エージェント数」予測も同社の見立てであり、確定した市場予測としては扱わない。'
    },
    {
      theme: 'セキュリティ/規制/標準化', title: 'AnthropicはフロンティアAIの独立評価者を組み込む政策原則を公表',
      summary: 'Anthropicは12月15日、フロンティアAI企業に独立評価者を組み込むための7つの政策原則を公表した。ニュースページは、評価者のアクセス、独立性、公開報告、政府の役割を扱う提言として位置付けている。ロードマップでは、独立評価者に通常の外部評価より深いモデル・内部情報へのアクセスを与えつつ独立性を守る方針を説明している。',
      date: '2026-12-15', sourceTitle: 'Anthropic: Policy principles for embedding independent evaluators in frontier AI companies', sourceUrl: 'https://www.anthropic.com/news/policy-principles-embedded-evaluators', sourceType: '一次情報（企業提言）', priority: '中', timing: '高リスクAIの評価・監査要件を設計する前', relevance: 84,
      relatedTags: ['AI', 'セキュリティ', '開発者ツール'], affected: ['AIガバナンス担当', 'セキュリティ・監査担当', '経営・法務担当'],
      change: '外部評価の実施有無だけでなく、評価者のアクセス範囲、資金・契約上の独立性、何を公開するかを制度設計として扱う提案が示された。',
      importance: '高リスクのAIでは、開発者の自己評価だけでは評価範囲や再現性を外部に説明しにくい。反面、深いアクセスは知的財産、個人情報、攻撃面のリスクも伴うため、秘密保持だけで独立性を確保したとみなすことはできない。',
      implication: '内部・外部を問わず、評価対象、アクセス権、データ最小化、利益相反、停止基準、報告先、公開範囲を事前に文書化し、監査証跡を残す。',
      uncertainty: 'これはAnthropicの政策提言であり、法令、規制要件、業界共通の監査基準として成立・施行した事実ではない。実装状況や他社・規制当局の採用は個別に確認が必要である。'
    },
    {
      theme: 'セキュリティ/規制/標準化', title: 'GoogleはAIを悪用する詐欺を含む年末期の詐欺傾向と対策を公表',
      summary: 'Googleは12月10日、AI、偽の顧客サポート番号、なりすましメッセージを使う詐欺傾向を公表した。記事は、偽のQRコード、動画ディープフェイク、コピーサイトなどを例に挙げ、Android、Search、Gmailで疑わしいリンク・通話・テキストを検知・警告する対策と、利用者向けの訓練コンテンツ拡大を説明している。',
      date: '2026-12-10', sourceTitle: 'Google: Our latest fraud and scams advisory', sourceUrl: 'https://blog.google/innovation-and-ai/technology/safety-security/fraud-scams-advisory-december-2026/', sourceType: '一次情報', priority: '高', timing: '年末商戦・顧客サポート・決済運用を見直す前', relevance: 89,
      relatedTags: ['AI', 'セキュリティ', 'クラウド'], affected: ['顧客サポート担当', 'セキュリティ運用担当', '決済・プロダクト担当'],
      change: '詐欺者がAIと既存のなりすまし手法を組み合わせる前提で、プロダクト内の警告、連絡経路の検証、利用者教育を重ねる必要性が改めて示された。',
      importance: '顧客サポート、請求、パスワード再設定、本人確認の各接点は、生成AIで自然さを増した偽連絡に狙われうる。注意喚起だけでは防ぎ切れず、正規連絡経路の明示、認証、異常検知、通報と復旧の導線が必要である。',
      implication: '公式ドメイン・電話番号・支払い手順を一貫して示し、サポート担当のなりすましを想定した本人確認、送金変更の二経路確認、フィッシング報告の受付・分析を整える。',
      uncertainty: 'Googleの記事は同社が観測した傾向と同社製品での対策を説明したものだ。各組織の被害発生率や、他社環境での検知効果を示す統計としては扱わない。'
    }
  ],
  actionCards: [
    { owner: 'AIプラットフォーム・開発担当', action: '新モデルの評価セット、品質・安全性・遅延・単価の合格条件、ロールバック手順を固定し、モデル変更を追跡可能にする', due: 'GPT-6.3 Astraなど新モデルの本番採用前', reason: '提供可否、対応機能、価格、管理クラウドでの条件が環境ごとに異なり得るため。' },
    { owner: 'インフラ・調達担当', action: 'AIワークロードのCPU、GPU、ツール実行、データ処理を分けて需要予測し、予約・従量・代替リージョン・停止条件を比較する', due: '次の容量計画・クラウド契約更新前', reason: '長期の計算資源コミットメントと実際の需要・供給計画を混同しないため。' },
    { owner: 'AIガバナンス・監査担当', action: '高リスクAIの評価対象、アクセス権、データ最小化、利益相反、停止基準、報告・公開範囲を文書化する', due: '次のAIリスク評価・外部評価委託前', reason: '独立評価は実施有無だけでなく、アクセスと独立性を検証可能にする必要があるため。' },
    { owner: 'プロダクト・顧客サポート担当', action: '正規連絡先と支払い変更手順を明示し、なりすましを想定した二経路確認、通報、復旧の導線を点検する', due: '年末商戦・キャンペーン開始前', reason: 'AIを悪用した自然な偽連絡を、注意喚起だけで防ぐことはできないため。' }
  ],
  sections: [
    { title: '調査条件', items: ['主対象期間: 2026-12-10 08:00 JSTから2026-12-17 08:00 JSTまで。重要情報が確認できたため、過去14日への遡及調査は行わなかった。', '主要確認入口: TechCrunch、Hacker News、Product Hunt、ProductZine、Forrester Blogs、TechFeed Startup / Innovation、TechFeed Marketing。候補抽出後、企業公式のリリースノート、ニュースルーム、公式ブログを優先して確認した。', '確認方針: 提供開始、契約発表、企業の政策提言、企業が観測した詐欺傾向を区別し、将来計画・見通しを提供済み能力、法令、確定した市場予測として扱わない。', '取得エラー: ProductZine RSSはHTTP 403: Forbidden。ほかの主要6入口はHTTP 200を確認した。'] },
    { title: 'エグゼクティブサマリー', items: ['AI/LLM/エージェント: 新モデルを採用する際は、モデル名の更新ではなく、タスク別評価、利用上限、コスト、ロールバックまでを変更管理に含める。', '開発者・インフラ動向: AIの容量計画はGPUだけでなく、エージェント実行、CPU、データ処理、ネットワーク、観測基盤を含めて設計する。', 'セキュリティ/規制/標準化: 独立評価の提言は規制決定ではないが、評価者のアクセスと独立性、報告範囲を内部統制として整理する材料になる。', '見逃し注意: 生成AIを使う詐欺は、モデル利用の可否だけでなく、顧客サポート、本人確認、決済変更、復旧導線の横断的な問題として対処する。'] },
    { title: 'テーマ別の調査結果', items: ['AI/LLM/エージェント: OpenAIのGPT-6.3 Astra API提供をカードで整理した。各環境の可用性と機能・価格は、公式参照と契約条件で確認する。', '開発者・インフラ動向: CloudflareのAI企業との長期CPU計算契約をカードで整理した。将来の展開予定と現在利用できる容量・価格は区別する。', 'セキュリティ/規制/標準化: Anthropicの独立評価原則とGoogleの詐欺対策アドバイザリをカードで整理した。前者は企業提言、後者は一企業が観測した傾向・対策である。', 'スタートアップ/市場/資本: 今週の主要確認入口と一次情報の調査範囲では、独立カードにすべき資金調達、M&A、上場、市場統計の重要な新規情報は確認できなかった。'] },
    { title: '注目すべき仮説と解くべき課題', items: ['仮説: モデルの切替頻度が上がるほど、競争優位は単発のモデル評価より、評価・切替・ロールバックを安全に繰り返せる変更管理能力に移る。反証には、同一タスクでの品質、コスト、障害、復旧時間を複数モデル・複数更新で継続比較する必要がある。', '課題: AIの容量計画をGPUだけで見積もらないこと。エージェントのツール実行、CPU処理、データ移動、ネットワーク、ログ・観測の需要と費用を同じ単位で把握する必要がある。', '課題: 独立評価で、深いアクセスと独立性を両立すること。対象データ、権限、守秘、利益相反、停止条件、公開範囲を後付けにしない。', '見逃し注意: なりすまし対策を利用者への注意喚起だけに寄せないこと。正規連絡先、本人確認、決済変更の確認、通報、復旧をプロダクトと運用に組み込む必要がある。'] },
    { title: '今週見直すべき意思決定', items: ['事業・プロダクト: AI機能の品質評価と、顧客を狙うなりすまし対策を別部門の課題にせず、リリース要件として扱う。', 'エンジニアリング: モデル更新ごとに、タスク別評価、コスト上限、ツール権限、監視、ロールバックを検証する。', 'リスク管理: AI基盤・外部評価・顧客接点の委託先について、責任分界とインシデント時の報告・停止・復旧を対応表にする。'] },
    { title: '今週検討すべき対応アクション', items: [] }
  ]
};
