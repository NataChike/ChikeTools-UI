import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import "./PrivacyPolicy.css";

export default function PrivacyPolicy() {
    return (
        <>
            <Helmet>
                <title>プライバシーポリシー | ちけの便利ツール</title>
                <meta
                    name="description"
                    content="ちけの便利ツールにおける個人情報の取得、利用、管理および外部サービスの利用について説明します。"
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
                        <time dateTime="2026-12-16">2026年12月16日</time>
                    </div>
                </header>

                <div className="privacy-content">
                    <p className="privacy-intro">
                        ChikeTools（以下「当サイト」といいます。）は、
                        利用者の個人情報を適切に取り扱うことが重要であると考えています。
                        このプライバシーポリシーでは、当サイトが提供するウェブサイトや関連ツールにおいて、
                        取得する情報、その利用目的および管理方法について説明します。
                    </p>

                    <section>
                        <h2>第1条（取得する情報）</h2>
                        <p>当サイトでは、サービスの提供にあたり、次の情報を取得する場合があります。</p>
                        <ul>
                            <li>
                                <strong>お問い合わせに関する情報</strong>
                                <p>
                                    お名前（任意）、メールアドレス、件名、お問い合わせ内容。
                                    お問い合わせフォームから送信された情報を、回答や必要な連絡のために取得します。
                                </p>
                            </li>
                            <li>
                                <strong>アカウント・プロフィールに関する情報</strong>
                                <p>
                                    メールアドレス、認証に必要な情報、ユーザーID、表示名および外部アカウント認証に伴って
                                    提供される情報。アカウントの作成、本人確認、ログイン、プロフィール表示やアカウント管理に利用します。
                                </p>
                            </li>
                            <li>
                                <strong>サービスの利用に伴う情報</strong>
                                <p>
                                    利用者が各ツールに入力・登録する情報、サービスの利用状況、アクセス日時、
                                    ブラウザや端末に関する情報など。各ツールの機能提供、保守、不具合対応のために
                                    必要な範囲で取り扱います。
                                </p>
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2>第2条（利用目的）</h2>
                        <p>取得した情報は、次の目的の範囲内で利用します。</p>
                        <ul>
                            <li>お問い合わせへの回答および連絡</li>
                            <li>アカウントの作成、認証、ログインおよびプロフィール管理</li>
                            <li>当サイトおよび各ツールの機能提供、維持、改善</li>
                            <li>不正利用の防止、セキュリティ確保および障害への対応</li>
                            <li>重要なお知らせなど、サービス運営上必要な連絡</li>
                            <li>法令または利用規約に対応するため</li>
                        </ul>
                    </section>

                    <section>
                        <h2>第3条（外部サービスの利用）</h2>
                        <p>
                            当サイトでは、サービスの提供や認証・データ管理のために外部サービスを利用しています。
                            現在のソースコード上では、Supabaseを認証およびデータベース接続に利用し、
                            GoogleおよびLINEのアカウントを利用したログイン機能を実装しています。
                        </p>
                        <p>
                            これらの外部サービスにおける情報の取り扱いは、各サービス提供事業者の
                            プライバシーポリシー等もご確認ください。
                        </p>
                        <div className="privacy-links">
                            <a href="https://supabase.com/privacy" target="_blank" rel="noopener noreferrer">
                                Supabase プライバシーポリシー ↗
                            </a>
                            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                                Google プライバシーポリシー ↗
                            </a>
                            <a href="https://www.lycorp.co.jp/ja/company/privacypolicy/" target="_blank" rel="noopener noreferrer">
                                LINEヤフー プライバシーポリシー ↗
                            </a>
                        </div>
                    </section>

                    <section>
                        <h2>第4条（ブラウザ内の保存情報・Cookie等）</h2>
                        <p>
                            当サイトのログイン機能では、ログイン状態の維持や認証処理のため、
                            ブラウザ内のストレージ等にセッション情報を保存する場合があります。
                            ブラウザの設定により保存情報を削除できますが、その場合は再ログインが必要になることがあります。
                        </p>
                        <p>
                            このほか、外部サービスや各ツールがCookie等を利用する場合があります。
                            それらの利用条件や設定方法については、各サービス提供事業者の案内をご確認ください。
                        </p>
                    </section>

                    <section>
                        <h2>第5条（第三者提供・外部委託）</h2>
                        <p>
                            当サイトは、法令に基づく場合を除き、本人の同意なく個人情報を第三者に提供しません。
                            ただし、サービスの提供、認証、データの保存・管理などに必要な範囲で、
                            外部サービス事業者に情報の取り扱いを委託する場合があります。
                        </p>
                    </section>

                    <section>
                        <h2>第6条（安全管理）</h2>
                        <p>
                            当サイトは、取り扱う情報への不正アクセス、漏えい、滅失、毀損等を防止するため、
                            利用するサービスの機能や運用状況に応じて、合理的な安全管理に努めます。
                        </p>
                    </section>

                    <section>
                        <h2>第7条（保存期間・削除）</h2>
                        <p>
                            取得した情報は、利用目的の達成に必要な期間、または法令上必要な期間保存します。
                            保存の必要がなくなった情報については、利用するサービスの仕様や運用状況に応じて、
                            適切な方法で削除または消去するよう努めます。
                        </p>
                    </section>

                    <section>
                        <h2>第8条（開示・訂正・利用停止等）</h2>
                        <p>
                            利用者ご本人から、当サイトが取り扱う個人情報について、開示、訂正、追加、削除、
                            利用停止等の申し出があった場合は、本人確認を行ったうえで、
                            法令に従い合理的な範囲で対応します。
                        </p>
                        <p>
                            ご希望の場合は、<Link to="/contact">お問い合わせフォーム</Link>からご連絡ください。
                        </p>
                    </section>

                    <section>
                        <h2>第9条（外部リンク）</h2>
                        <p>
                            当サイトから外部サイトや外部サービスへ移動できる場合があります。
                            移動先での個人情報の取り扱いについては、各運営者のプライバシーポリシー等をご確認ください。
                            当サイトは、移動先における情報の取り扱いについて責任を負いません。
                        </p>
                    </section>

                    <section>
                        <h2>第10条（本ポリシーの変更）</h2>
                        <p>
                            当サイトは、法令の改正やサービス内容の変更等に応じて、
                            本ポリシーを改定することがあります。改定後の内容は、
                            当サイト上に掲載した時点または別途定める時点から適用します。
                        </p>
                    </section>

                    <section>
                        <h2>第11条（お問い合わせ・運営者情報）</h2>
                        <p>
                            本ポリシーに関するお問い合わせは、以下までご連絡ください。
                        </p>
                        <div className="privacy-contact">
                            <p><strong>サイト名：</strong>ChikeTools（ちけの便利ツール）</p>
                            <p><strong>運営者：</strong>ちけ</p>
                            <p>
                                <strong>お問い合わせ：</strong>
                                <Link to="/contact">お問い合わせフォーム</Link>
                            </p>
                            <p>
                                <strong>メールアドレス：</strong>
                                <a href="mailto:chiketools@gmail.com">chiketools@gmail.com</a>
                            </p>
                        </div>
                    </section>
                </div>

                <footer className="privacy-footer">
                    <p>© ChikeTools</p>
                </footer>
            </article>
        </>
    );
}
