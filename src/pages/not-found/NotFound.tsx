import { Link } from "react-router-dom";
import "./NotFound.css"

function NotFound() {
    return (
        <div className="not-found">
            <h1>404</h1>
            <h2>ページが見つかりません</h2>
            <p>
                お探しのページは存在しないか、
                移動または削除された可能性があります。
            </p>
            <Link to="/">トップページへ戻る</Link>
        </div>
    );
}

export default NotFound;