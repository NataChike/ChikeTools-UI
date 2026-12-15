import { Helmet } from "react-helmet-async";
import "./Terms.css";

export default function Terms() {
    return (
        <>
            <Helmet>
                <title>利用規約 | ちけの便利ツール</title>
                <meta
                    name="description"
                    content="ちけの便利ツールの利用規約ページです。"
                />
                <link
                    rel="canonical"
                    href="https://chiketools.com/terms"
                />
            </Helmet>

            <article className="terms-policy">
                {/* ヘッダー */}
                <header className="terms-header">
                    <span className="terms-label">TERMS OF SERVICE</span>

                    <h1>利用規約</h1>

                    <p className="terms-description">
                        ChikeToolsをご利用いただく際の利用条件について
                    </p>

                    <div className="terms-meta">
                        <span>制定日</span>
                        <time dateTime="2025-10-18">2025年10月18日</time>
                    </div>
                </header>

                {/* 本文 */}
                <div className="terms-content">
                    <p className="terms-intro">
                        本利用規約（以下「本規約」といいます。）は、
                        ChikeTools（以下「当サイト」といいます。）が提供する
                        サービスの利用条件を定めるものです。
                        ユーザーは、本サイトを利用することにより、
                        本規約に同意したものとみなします。
                    </p>

                    <section>
                        <h2>第1条（適用範囲）</h2>
                        <p>
                            本規約は、当サイトの利用に関するすべての関係に適用されます。
                        </p>
                    </section>

                    <section>
                        <h2>第2条（禁止事項）</h2>
                        <p>
                            ユーザーは、当サイトの利用にあたり、
                            以下の行為を行ってはなりません。
                        </p>

                        <ul className="terms-list">
                            <li>法令または公序良俗に違反する行為</li>
                            <li>
                                他者の権利を侵害する行為
                                （著作権、商標権、プライバシー権など）
                            </li>
                            <li>当サイトの運営を妨害する行為</li>
                            <li>
                                不正アクセス、ウイルス配布、
                                サーバー攻撃などの行為
                            </li>
                            <li>
                                当サイトの内容を無断転載・改変・再配布する行為
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2>第3条（免責事項）</h2>
                        <p>
                            当サイトは、掲載する情報の正確性・有用性を
                            保証するものではありません。
                            ユーザーが当サイトを利用することで発生した
                            損害・トラブルについて、当サイトは一切の責任を負いません。
                        </p>
                        <p>
                            また、当サイトは予告なくサービス内容の変更、
                            停止、または削除を行うことがあります。
                        </p>
                    </section>

                    <section>
                        <h2>第4条（著作権）</h2>
                        <p>
                            当サイト内に掲載されるすべてのテキスト、画像、
                            プログラム、デザイン等の著作権は、
                            当サイト運営者または正当な権利者に帰属します。
                            許可なく複製・転載・改変することを禁止します。
                        </p>
                    </section>

                    <section>
                        <h2>第5条（広告およびアフィリエイトについて）</h2>
                        <p>
                            当サイトでは、Google AdSenseなどの第三者配信の
                            広告サービスを利用しています。
                            これらの広告配信事業者は、Cookieを使用して
                            ユーザーの興味・関心に基づく広告を表示する場合があります。
                        </p>

                        <p>
                            Cookieを無効にする方法やGoogleの広告に関する
                            詳細は、以下のページをご確認ください。
                        </p>

                        <div className="terms-links">
                            <a
                                href="https://policies.google.com/technologies/ads"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Google ポリシーと規約 ↗
                            </a>
                        </div>
                    </section>

                    <section>
                        <h2>第6条（外部リンクについて）</h2>
                        <p>
                            当サイトには外部サイトへのリンクが含まれることがあります。
                            リンク先サイトの利用やその内容について、
                            当サイトは一切の責任を負いません。
                        </p>
                    </section>

                    <section>
                        <h2>第7条（規約の変更）</h2>
                        <p>
                            当サイトは、必要に応じて本規約の内容を変更することができます。
                            変更後の内容は、本ページに掲載された時点で効力を生じます。
                        </p>
                    </section>

                    <section>
                        <h2>第8条（準拠法・裁判管轄）</h2>
                        <p>
                            本規約の解釈および適用は、日本法に準拠します。
                            本サイトに関して紛争が生じた場合は、
                            運営者所在地を管轄する日本の裁判所を
                            第一審の専属的合意管轄裁判所とします。
                        </p>
                    </section>
                </div>

                {/* フッター */}
                <footer className="terms-footer">
                    <p>© ChikeTools</p>
                </footer>
            </article>
        </>
    );
}