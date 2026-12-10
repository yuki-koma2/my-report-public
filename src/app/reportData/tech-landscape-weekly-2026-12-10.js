export const report = {
  id: 'tech-landscape-weekly-2026-12-10',
  title: 'テック情勢週次レポート 2026-12-10週',
  category: 'テック情勢',
  articleType: 'weekly',
  articleTypeLabel: '週次最新情報',
  cadence: '週次で自動更新・追加',
  tags: ['AI', 'セキュリティ', 'クラウド', '開発者ツール', 'テック情勢'],
  summary: '2026年12月3日08:00 JSTから12月10日08:00 JSTまでの公開情報をもとに、ポスト量子暗号移行の再評価、AIを使う脆弱性対応、AI本番基盤の統合、AI安全をめぐる企業提言を整理した週次レポートです。規制の提言や企業の将来計画は、施行済みの規制・提供済み機能と区別しています。過去14日への遡及調査は行っていません。',
  publishedAt: '2026-12-10',
  checkedAt: '2026-12-10',
  sources: [
    { title: 'NIST: Statement on Implications of Recent Research on Cryptographic Security', url: 'https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security', type: '一次情報', publishedAt: '2026-12-03', checkedAt: '2026-12-10' },
    { title: 'OpenAI: Scaling a coordinated response to critical vulnerabilities', url: 'https://openai.com/index/vulnerability-response-with-ai/', type: '一次情報', publishedAt: '2026-12-08', checkedAt: '2026-12-10' },
    { title: 'Cloudflare and Nebius Partner to Simplify and Secure AI Production for Enterprises', url: 'https://www.cloudflare.com/press/press-releases/2026/cloudflare-and-nebius-partner-to-simplify-and-secure-ai-production-for-enterprises/', type: '一次情報', publishedAt: '2026-12-08', checkedAt: '2026-12-10' },
    { title: 'Microsoft: AI safety can’t wait', url: 'https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/', type: '一次情報（企業提言）', publishedAt: '2026-12-08', checkedAt: '2026-12-10' },
    { title: 'TechCrunch RSS', url: 'https://techcrunch.com/feed/', type: 'RSS', checkedAt: '2026-12-10' },
    { title: 'Hacker News RSS', url: 'https://news.ycombinator.com/rss', type: 'RSS', checkedAt: '2026-12-10' },
    { title: 'Product Hunt RSS', url: 'https://www.producthunt.com/feed', type: 'RSS', checkedAt: '2026-12-10' },
    { title: 'ProductZine RSS', url: 'https://productzine.jp/rss/new/20/index.xml', type: 'RSS', checkedAt: '2026-12-10', failureType: 'HTTP 403: Forbidden' },
    { title: 'Forrester Blogs RSS', url: 'https://go.forrester.com/blogs/feed/', type: 'RSS', checkedAt: '2026-12-10' },
    { title: 'TechFeed Startup / Innovation', url: 'https://techfeed.io/feeds/categories/Startup%20%2F%20Innovation?userId=667a89b3185e12081e95a7b5', type: 'RSS', checkedAt: '2026-12-10' },
    { title: 'TechFeed Marketing', url: 'https://techfeed.io/feeds/categories/Marketing?userId=667a89b3185e12081e95a7b5', type: 'RSS', checkedAt: '2026-12-10' }
  ],
  highlights: [
    'NISTは12月3日、量子計算とより強力な分析能力の進展を踏まえ、高リスク・重要システムを優先してPQC移行を加速し、従来暗号の廃止時期を再評価すると表明した。直ちに既存のPQC標準が無効になったという発表ではない。',
    'OpenAIは12月8日、AIを用いて影響範囲と暫定防御策を調べた脆弱性対応の事例を公表した。AIによる候補生成や解析を、保守者による検証、ベンダーへの報告、パッチ適用の代替とは扱えない。',
    'CloudflareとNebiusは12月8日、AIクラウドとアプリケーション配信・保護を統合する提携を発表した。統合の効果は将来見通しを含むため、可用性、価格、責任分界を導入環境で検証する必要がある。',
    'Microsoftは12月8日、フロンティアモデルへの政府評価や高リスク計算資源へのKYCなどを提言した。これは企業の政策提言であり、規制の成立・施行を意味しない。',
    'ProductZine RSSはHTTP 403で取得できなかった。ほかの主要6入口はHTTP 200を確認した。'
  ],
  lead: {
    title: '今週の判断ポイント',
    body: 'AIの能力向上は、ソフトウェアの欠陥発見、クラウド基盤、暗号資産管理、規制議論を同時に動かしている。今週は「AIを導入するか」ではなく、重要資産を棚卸しし、権限・監査・緊急対応を技術スタックと一緒に設計できているかを確認する局面である。特にPQC移行と脆弱性対応は、発見能力の高さではなく、影響判定、パッチ適用、復旧を含む時間で評価する。',
    quote: 'AIで発見が速くなるほど、暗号移行、パッチ、権限、監査の実装速度が防御力を決める。'
  },
  dashboardMetrics: [
    { label: '対象期間', value: '7日', caption: '2026-12-03 08:00 JSTから2026-12-10 08:00 JSTまで。過去14日への遡及調査なし', tone: 'primary' },
    { label: '高優先度', value: '3テーマ', caption: 'PQC移行、AI支援の脆弱性対応、AI本番基盤の責任分界', tone: 'high' },
    { label: '提言・予測', value: '1件', caption: 'MicrosoftのAI安全政策提言。規制成立・施行とは区別', tone: 'deadline' },
    { label: '取得エラー', value: '1件', caption: 'ProductZine RSSがHTTP 403。ほか6つの主要確認入口はHTTP 200', tone: 'primary' }
  ],
  topicCards: [
    {
      theme: 'セキュリティ/規制/標準化', title: 'NISTは高リスク・重要システムのPQC移行加速と廃止時期の再評価を表明',
      summary: 'NISTは12月3日、最近の暗号安全性に関する研究を踏まえ、民間・公共部門が高リスク・重要システムを優先してポスト量子暗号（PQC）への計画的な移行を積極的に加速すべきだと表明した。NISTはPQC標準への信頼を維持するとしつつ、量子脆弱な暗号の十分性を再評価し、PQC展開を重視する、より積極的な廃止時期を公表予定としている。',
      date: '2026-12-03', sourceTitle: 'NIST: Statement on Implications of Recent Research on Cryptographic Security', sourceUrl: 'https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security', sourceType: '一次情報', priority: '高', timing: '次の暗号・PKI・長期保管計画の見直し時', relevance: 98,
      relatedTags: ['セキュリティ', 'クラウド', '開発者ツール'], affected: ['CISO', 'PKI・基盤運用担当', '調達・法務担当'],
      change: 'PQC移行は将来の検討ではなく、高リスク資産を起点に計画を加速する対象として明示された。',
      importance: '証明書、鍵管理、VPN、署名、長期保管データは依存関係が多く、暗号方式の置換に互換性、性能、ベンダー対応、証跡更新を要する。期限発表を待ってからの一斉移行では間に合わない可能性がある。',
      implication: '暗号資産の台帳を作り、データの秘匿必要期間、更新可能性、外部接続、ベンダーのPQCロードマップで優先順位を決める。新しい廃止時期が公表されるまでは、それを確定期限として扱わない。',
      uncertainty: 'NISTは改定時期を「soon」としており、個別アルゴリズムや製品の廃止日、各国・民間組織への法的義務は本発表だけでは確定していない。'
    },
    {
      theme: 'AI/LLM/エージェント', title: 'OpenAIはAIを用いた重大脆弱性対応で、影響判定・暫定防御・連携を重視する事例を公表',
      summary: 'OpenAIは12月8日、Codexとフロンティアモデルを使い、ソフトウェア製品間で脆弱性の影響範囲を調べ、パッチ提供前の暫定防御を研究環境で設計・検証した事例を公表した。記事では、検証結果をMicrosoftに共同報告し、CISAにも通知したとしている。',
      date: '2026-12-08', sourceTitle: 'OpenAI: Scaling a coordinated response to critical vulnerabilities', sourceUrl: 'https://openai.com/index/vulnerability-response-with-ai/', sourceType: '一次情報', priority: '高', timing: 'AI支援の脆弱性対応フローを導入する前', relevance: 96,
      relatedTags: ['AI', 'セキュリティ', '開発者ツール'], affected: ['セキュリティ対応チーム', 'ソフトウェア保守者', 'SRE・基盤運用担当'],
      change: 'AI支援を、脆弱性候補の発見だけでなく、構成差を含む影響分析と暫定防御の検証に使う運用事例が示された。',
      importance: 'AIで発見速度が上がっても、実環境での露出確認、パッチの副作用確認、責任ある開示、顧客への展開が遅ければ防御上の空白は縮まらない。',
      implication: 'AI支援の調査には、所有・許可済みの検証環境、構成証跡、保守者の承認、ベンダー連携、例外時の緩和策、パッチ適用後の確認を必須ゲートとして組み込む。',
      uncertainty: '本件は発表元が扱った特定の脆弱性・環境の事例である。AIが同様の精度で影響判定やパッチ検証を行えること、または無認可の調査を正当化することを示すものではない。'
    },
    {
      theme: '開発者・インフラ動向', title: 'CloudflareとNebiusはAIクラウドと配信・保護機能の統合提携を発表',
      summary: 'CloudflareとNebiusは12月8日、Nebius Cloudの利用者がCloudflareのアプリケーション配信・保護機能をNebius APIとコンソールから扱えるネイティブ統合を提供する計画を発表した。発表では、グローバル負荷分散、ヘルスチェック、アプリケーション層DDoS対策、WAF、APIセキュリティを挙げている。',
      date: '2026-12-08', sourceTitle: 'Cloudflare and Nebius Partner to Simplify and Secure AI Production for Enterprises', sourceUrl: 'https://www.cloudflare.com/press/press-releases/2026/cloudflare-and-nebius-partner-to-simplify-and-secure-ai-production-for-enterprises/', sourceType: '一次情報', priority: '高', timing: 'AIサービスの本番基盤・クラウド契約を決める前', relevance: 92,
      relatedTags: ['AI', 'クラウド', 'セキュリティ'], affected: ['プラットフォーム担当', 'SRE', '調達・プロダクト責任者'],
      change: 'AIクラウドの計算資源と、公開アプリケーションの可用性・セキュリティ機能を一体で提供する統合方針が発表された。',
      importance: 'AIアプリケーションではモデル推論基盤に加え、経路制御、認証、API保護、障害時の切替、責任分界が顧客体験とリスクに直接影響する。',
      implication: '統合製品を選ぶ際は、対応リージョン、SLO、障害時の切替、ログの所在、鍵・ID管理、価格、一次サポート窓口を、モデル性能とは別に検証する。',
      uncertainty: '発表には将来提供する統合と期待効果が含まれる。提供開始日、利用可能地域、価格、個別環境での可用性・セキュリティ効果は契約・技術資料で別途確認が必要である。'
    },
    {
      theme: 'セキュリティ/規制/標準化', title: 'MicrosoftはフロンティアAIへの政府評価や高リスク計算資源のKYCを提言',
      summary: 'Microsoftは12月8日、危険なAI能力への法的制限、フロンティアモデルへの政府評価、クラウド提供者による高リスク計算資源・モデル機能へのリスクベースKYC、AIインシデント対応力の整備、国際協力を提言した。',
      date: '2026-12-08', sourceTitle: 'Microsoft: AI safety can’t wait', sourceUrl: 'https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/', sourceType: '一次情報（企業提言）', priority: '中', timing: 'AI基盤のガバナンス・契約要件を更新する前', relevance: 82,
      relatedTags: ['AI', 'セキュリティ', 'クラウド'], affected: ['経営・リスク管理', 'AIガバナンス担当', 'クラウド調達担当'],
      change: 'モデル提供者だけでなく、計算資源・クラウド提供者にKYCや運用上の安全責任を広げるという企業の政策提言が公表された。',
      importance: '規制化の有無にかかわらず、本人・組織確認、権限分離、ログ、停止手段、インシデント連絡は高リスクAIの導入要件として顧客・規制当局から問われる可能性がある。',
      implication: '自組織のAI利用について、モデル、計算資源、ツール権限、認証、監査ログ、緊急停止、委託先の責任を対応表にし、将来の契約・規制要求に備える。',
      uncertainty: 'これはMicrosoftの政策提言であり、法律、規制、国際合意、またはクラウド事業者共通の提供要件として成立・施行したものではない。'
    }
  ],
  actionCards: [
    { owner: 'セキュリティ・基盤運用担当', action: '暗号利用資産を棚卸しし、長期保護データと重要システムからPQC移行の依存関係・更新可能性を評価する', due: '次の暗号・PKIロードマップ更新前', reason: 'NISTが高リスク・重要システムを優先した移行加速と廃止時期の再評価を表明したため。' },
    { owner: 'セキュリティ対応・開発担当', action: 'AI支援の脆弱性対応に、許可環境、構成証跡、保守者承認、開示、暫定防御、パッチ後確認のゲートを設ける', due: 'AI支援ツールの本番導入前', reason: '発見速度だけでは、影響判定と安全な復旧を保証できないため。' },
    { owner: 'プラットフォーム・調達担当', action: 'AI本番基盤の候補について、可用性、API保護、ログ、鍵管理、責任分界、障害時の切替を検証する', due: 'クラウド・AI基盤の契約または更新前', reason: '統合提携の発表に含まれる将来効果を、自組織の要件充足と混同しないため。' },
    { owner: 'AIガバナンス・法務担当', action: '高リスクAIの利用者確認、権限分離、監査、緊急停止、委託先責任を整理する', due: '次のAI利用規程・契約見直し時', reason: 'KYCや政府評価は提言段階でも、導入審査・契約で問われうるため。' }
  ],
  sections: [
    { title: '調査条件', items: ['主対象期間: 2026-12-03 08:00 JSTから2026-12-10 08:00 JSTまで。重要情報が確認できたため、過去14日への遡及調査は行わなかった。', '主要確認入口: TechCrunch、Hacker News、Product Hunt、ProductZine、Forrester Blogs、TechFeed Startup / Innovation、TechFeed Marketing。候補抽出後、NIST、企業公式発表・公式ブログを優先して確認した。', '確認方針: 公的機関の移行方針、企業の対応事例、企業間提携、企業の政策提言を区別し、将来計画や提言を規制の成立・提供済み性能として扱わない。', '取得エラー: ProductZine RSSはHTTP 403: Forbidden。ほかの主要6入口はHTTP 200を確認した。'] },
    { title: 'エグゼクティブサマリー', items: ['セキュリティ: PQC移行は、暗号資産の棚卸しと重要システムの優先順位付けから始める。改定後の廃止時期が出るまでは、未発表の日付を確定期限にしない。', 'AI/開発者ツール: AI支援の脆弱性対応は、検出数ではなく影響判定、ベンダー連携、緩和、パッチ、適用確認までの時間と品質で管理する。', 'クラウド: AI本番化では、計算資源のほかに、経路制御、API保護、ログ、鍵、障害対応の責任分界を検証する。', '規制・標準化: Microsoftの安全提言は政策提言であり、施行済み規制ではない。ただしKYC、権限分離、監査、停止可能性は内部統制として先に整理できる。'] },
    { title: 'テーマ別の調査結果', items: ['AI/LLM/エージェント: AIを脆弱性の影響分析と暫定防御の検証に使う事例をカードで整理した。モデルの能力主張ではなく、人間の検証・開示・修正工程を評価対象にする。', '開発者・インフラ動向: CloudflareとNebiusの統合提携をカードで整理した。提供計画と実際のSLO・価格・地域対応は区別して確認する。', 'セキュリティ/規制/標準化: NISTのPQC移行加速と、MicrosoftのAI安全提言をカードで整理した。後者は規制決定ではない。', 'スタートアップ/市場/資本: 今週の主要確認入口と一次情報の調査範囲では、独立カードにすべき資金調達、M&A、上場、市場統計の重要な新規情報は確認できなかった。'] },
    { title: '注目すべき仮説と解くべき課題', items: ['仮説: AIによって脆弱性の発見が速くなるほど、組織の安全性の差は発見能力ではなく、資産の可視化、影響判定、パッチ適用、復旧の処理能力に現れる。反証には、AIあり・なしで同じ脆弱性群を処理した際の修正完了時間、誤判定、障害率の比較が必要である。', '課題: PQCへの移行で、暗号方式を単独で置き換えようとしないこと。鍵管理、証明書、接続先、端末、データ保存期間、委託先を含む依存関係を可視化する必要がある。', '課題: AI本番基盤で、クラウド・AI基盤・ネットワーク・アプリケーションの責任分界を曖昧にしないこと。可用性、ログ、鍵、DDoS・API保護、障害時の連絡・復旧を契約と運用に落とす必要がある。', '見逃し注意: 企業の安全政策提言は、規制成立の事実ではない。ただし提言に含まれるKYC、監査、権限分離、停止可能性は、顧客・調達・規制の要求になり得るため継続監視する。'] },
    { title: '今週見直すべき意思決定', items: ['事業・プロダクト: 高リスクのAI利用では、利用者・組織の確認、ツール権限、ログ、停止、例外処理を要件にする。', 'エンジニアリング: AI支援の脆弱性対応に、人間の承認と検証環境を外せないゲートとして入れる。', 'リスク管理: PQC対応の対象を、重要度とデータ保護期間で優先付けし、未発表の期限を前提にしない。'] },
    { title: '今週検討すべき対応アクション', items: [] }
  ]
};
