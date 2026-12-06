import { useNavigate } from "react-router-dom";
import "./NotFound.css"

function NotFound() {
    const navigate = useNavigate();

    return (
        <div className="not-found">
            <h1>404</h1>
            <h2>ページが見つかりません</h2>
            <p>
                お探しのページは存在しないか、
                移動または削除された可能性があります。
            </p>
            <button
                className="ctBtn purpleBtn"
                onClick={() => navigate("/")}
            >
                トップページへ戻る
            </button>
        </div>
    );
}

export default NotFound;