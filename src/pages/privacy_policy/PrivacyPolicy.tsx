import { Helmet } from "react-helmet-async";
import "./PrivacyPolicy.css";

export default function PrivacyPolicy() {
    return (
        <>
            <Helmet>
                <title>プライバシーポリシー | ちけの便利ツール</title>
                <meta
                    name="description"
                    content="ちけの便利ツールのプライバシーポリシーページです。"
                />
                <link
                    rel="canonical"
                    href="https://chiketools.com/privacy-policy"
                />
            </Helmet>

            <article className="privacy-policy">
                <header className="privacy-header">
                    <span className="privacy-label">PRIVACY POLICY</span>

                    <h1>プライバシーポリシー</h1>

                    <p className="privacy-description">
                        ChikeToolsにおける個人情報の取り扱いについて
                    </p>

                    <div className="privacy-meta">
                        <span>最終更新日</span>
                        <time dateTime="2025-10-08">2025年10月8日</time>
                    </div>
                </header>

                <div className="privacy-content">
                    <p className="privacy-intro">
                        ChikeToolsは、利用者の個人情報を適切に保護し、
                        必要な範囲でのみ取得・利用します。
                        本ポリシーでは、取得する情報、利用目的、第三者提供、
                        Cookieの取り扱いなどについて説明します。
                    </p>

                    <section>
                        <h2>取得する情報と利用目的</h2>
                        <ul>
                            <li>
                                <strong>お問い合わせフォームで取得する情報</strong>
                                <p>
                                    名前、メールアドレス、お問い合わせ内容。
                                    お問い合わせへの回答や連絡のために利用します。
                                </p>
                            </li>
                            <li>
                                <strong>アクセス解析のために自動取得する情報</strong>
                                <p>
                                    IPアドレス、閲覧ページ、参照元、端末情報、
                                    ブラウザ情報、Cookieなど。
                                    サイト改善や統計データ作成のために利用します。
                                </p>
                            </li>
                            <li>
                                <strong>広告配信に関連して取得される情報</strong>
                                <p>
                                    広告配信事業者がCookieや端末識別子を取得する場合があります。
                                    広告配信や効果測定のために利用されます。
                                </p>
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2>Cookieなどの利用</h2>
                        <p>
                            当サイトでは、利便性向上、アクセス解析、広告配信のために
                            Cookieを使用することがあります。
                            Cookieはブラウザ設定により無効化できますが、
                            一部機能が正しく動作しない場合があります。
                        </p>
                        <p>
                            Google広告やGoogle Analyticsによるデータ収集については、
                            以下をご確認ください。
                        </p>
                        <div className="privacy-links">
                            <a
                                href="https://policies.google.com/technologies/ads"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Google 広告に関するポリシー ↗
                            </a>
                            <a
                                href="https://marketingplatform.google.com/about/analytics/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Google Analytics ↗
                            </a>
                        </div>
                    </section>

                    <section>
                        <h2>第三者提供</h2>
                        <p>
                            法令に基づく場合を除き、利用者の同意なく個人情報を
                            第三者に提供しません。
                            ただし、広告配信やアクセス解析のため、
                            必要な範囲で外部サービスにデータ処理を委託することがあります。
                        </p>
                    </section>

                    <section>
                        <h2>安全管理</h2>
                        <p>
                            当サイトは、個人情報の漏えい、滅失、毀損を防止するため、
                            適切な安全管理に努めます。
                            Google Analyticsを利用する場合、
                            IPアドレスの匿名化など必要な設定を行います。
                        </p>
                    </section>

                    <section>
                        <h2>広告配信についての選択</h2>
                        <p>
                            利用者は、ブラウザ設定や広告配信事業者が提供するツールから、
                            広告表示やパーソナライズ広告に関する設定を管理できます。
                        </p>
                        <div className="privacy-links">
                            <a
                                href="https://adssettings.google.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Google 広告設定 ↗
                            </a>
                        </div>
                    </section>

                    <section>
                        <h2>外部リンク</h2>
                        <p>
                            当サイトには外部サイトへのリンクが含まれる場合があります。
                            リンク先サイトでの個人情報の取り扱いについて、
                            当サイトは責任を負いません。
                        </p>
                    </section>

                    <section>
                        <h2>開示・訂正・削除</h2>
                        <p>
                            利用者が自己の個人情報の開示、訂正、追加、削除、
                            利用停止を希望する場合は、
                            お問い合わせフォームからご連絡ください。
                            合理的な範囲で速やかに対応します。
                        </p>
                    </section>

                    <section>
                        <h2>免責事項</h2>
                        <p>
                            当サイトは、掲載情報の正確性や最新性に努めますが、
                            その完全性を保証するものではありません。
                            当サイトの利用により発生した損害について、
                            一切の責任を負いません。
                        </p>
                    </section>
                </div>

                <footer className="privacy-footer">
                    <p>© ChikeTools</p>
                </footer>
            </article>
        </>
    );
}