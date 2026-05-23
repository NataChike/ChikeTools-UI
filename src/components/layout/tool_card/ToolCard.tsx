import "./ToolCard.css";
import "./../../common/Badge.css"

type ToolCardProps = {
    title: string;
    description: string;
    href: string;
    isDisabled: boolean;
    loginRequired?: boolean;
};

export default function ToolCard({
    title,
    description,
    href,
    isDisabled,
    loginRequired,
}: ToolCardProps) {

    return (
        <div className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm">
                <div className="card-body">
                    <h5 className="card-title d-flex align-items-center gap-2">
                        {title}
                        {loginRequired && (
                            <span className="badge-login">
                                <i className="bi bi-lock-fill"></i>
                                ログイン必須
                            </span>
                        )}
                    </h5>
                    <p className="card-text">
                        {description}
                    </p>
                    <button
                        onClick={() => {
                            window.location.href = href;
                        }}
                        className="btn btn-primary w-100"
                        disabled={isDisabled}
                    >
                        {isDisabled ? "現在使えません" : "使ってみる"}
                    </button>
                </div>
            </div>
        </div>
    );
}