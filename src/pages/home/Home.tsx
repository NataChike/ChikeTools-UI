import { Helmet } from 'react-helmet-async'
import MainLayout from "../../components/layout/main_layout/MainLayout";

export default function Home() {
    return (
        <>
            <Helmet>
                <title>ちけの便利ツール</title>
                <meta name="description" content="ちけの便利ツールは、ドラゴンクエストXなどのゲームや日常に役立つ無料ツールを提供し、管理人がブログも投稿しているサイトです。" />
                <link rel="canonical" href="https://chiketools.com/" />
            </Helmet>
            <MainLayout></MainLayout>
        </>
    );
}