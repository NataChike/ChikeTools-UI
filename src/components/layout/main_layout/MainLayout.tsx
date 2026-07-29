import ToolCard from "../tool_card/ToolCard.tsx";

export default function MainLayout() {
    return (
        <>
            <h2 className="subtitle">提供中のツール</h2>
            <div className="row g-4">
                <ToolCard
                    title="DQX | 職人計算機"
                    description="作成物に必要な素材をまとめて計算できるツールです。木工職人とさいほう職人向けの計算機能もあります。"
                    href="/dq10/crafter-calculator/"
                    isDisabled={false}
                    loginRequired={false}
                />
                <ToolCard
                    title="ドライブヒストリー (ドラヒス)"
                    description="ドライブに関する数値を記録できるツールです。月ごとの燃費や走行距離、ガソリンなどの出費を記録できます。"
                    href="/drive-history/"
                    isDisabled={false}
                    loginRequired={true}
                />
                <ToolCard
                    title="アメノン (AmeNotification)"
                    description="LINEから設定したタイミングで雨の通知が来ます。天気予報を見ない人やLINE以外の通知を見ない人におすすめです。"
                    href="/ame-notification/"
                    isDisabled={false}
                    loginRequired={true}
                />
                <ToolCard
                    title="ハイウェイピック (HighwayPick)"
                    description="目的地までで効率的な高速道路の使い方を調べることができるツールです。"
                    href="/highway-pick/"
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
