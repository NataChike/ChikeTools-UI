import ToolCard from "../tool_card/ToolCard.tsx";
import "./MainLayout.css";

export default function MainLayout() {
    return (
        <>
            <section className="site-introduction" aria-labelledby="site-introduction-title">
                <p className="site-introduction-label">ABOUT</p>
                <h1 id="site-introduction-title">ちけの便利ツールとは</h1>
                <p>
                    ちけの便利ツールは、ゲームや日々の暮らしで「これがあると便利」を形にした、個人運営の無料ツールサイトです。<br></br>
                    使い方や開発のことはブログでも紹介しています。
                </p>
            </section>
            <h2 className="subtitle">提供中のツール</h2>
            <div className="row g-4">
                <ToolCard
                    title="DQX | 職人計算機"
                    description="ドラゴンクエストX（ドラクエ10）の職人向け計算ツールです。さいほう・木工などの数値計算や、各職人の素材計算に利用できます。"
                    href="/dq10/crafter-calculator/"
                    isDisabled={false}
                    loginRequired={false}
                />
                <ToolCard
                    title="ドライブヒストリー (ドラヒス)"
                    description="毎月の燃費や走行距離などドライブに関するデータを記録することができます。"
                    href="/drive-history/"
                    isDisabled={false}
                    loginRequired={true}
                />
                <ToolCard
                    title="アメノン (AmeNotification)"
                    description="住んでいる地域や通知タイミングを設定することでアメノン（LINEbot）から雨の通知が届きます。"
                    href="/ame-notification/"
                    isDisabled={false}
                    loginRequired={true}
                />
                <ToolCard
                    title="ハイウェイピック (HighwayPick)"
                    description="高速と下道を組み合わせた料金計算をし、一番コスパの良いルートを見つけることができます。"
                    href="/highway-pick/"
                    isDisabled={false}
                    loginRequired={false}
                />
                <ToolCard
                    title="マッスルタイマー (MuscleTimer)"
                    description="マッスルタイマーはセット数やステップを設定し、自分だけのメニューが作れる高性能タイマーです。"
                    href="/muscle-timer/"
                    isDisabled={false}
                    loginRequired={false}
                />
                <ToolCard
                    title="ちけのブログ"
                    description="ちけがいろいろな記事を書いていくページ。ツールの説明もこのブログに書いてます。"
                    href="/blog/"
                    isDisabled={false}
                    loginRequired={false}
                />
            </div>
        </>
    );
}


