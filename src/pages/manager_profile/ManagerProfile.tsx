import { Helmet } from 'react-helmet-async'
import "./ManagerProfile.css";

export default function ManagerProfile() {
	return (
		<>
			<Helmet>
				<title>管理者プロフィール | ちけの便利ツール</title>
				<meta name="description" content="ちけの便利ツールを運営している「ちけ」のプロフィールページです。" />
				<link rel="canonical" href="https://chiketools.com/manager-profile" />
			</Helmet>
			<main className="flex-grow-1 container py-4">
				<div className="row justify-content-center">
					<div className="col-12 col-md-8 col-lg-6">

						<h2 className="mb-4 text-center">
							<i className="bi bi-person-fill me-2"></i>管理者プロフィール
						</h2>

						<section id="image" className="text-center mb-4">
							<img src="/image/ちけのプロフィール画像.jpg" alt="ちけのプロフィール画像" className="profile-image img-fluid shadow-sm" />
						</section>

						<section id="about" className="mb-4">
							<h3>
								<i className="bi bi-chat-heart-fill me-2"></i>About
							</h3>
							<p>
								わざわざプロフィールページに飛んでいただきありがとうございます！<br />
								このサイトを運営している <strong>ちけ</strong> と申します。
							</p>
						</section>

						<section id="skill" className="mb-4">
							<h3>
								<i className="bi bi-code-slash me-2"></i>Skill
							</h3>
							<ul className="list-unstyled">
								<li><i className="bi bi-check-circle-fill text-success me-1"></i>Java</li>
								<li><i className="bi bi-check-circle-fill text-success me-1"></i>Python</li>
								<li><i className="bi bi-check-circle-fill text-success me-1"></i>TypeScript</li>
								<li><i className="bi bi-check-circle-fill text-success me-1"></i>Spring Boot</li>
								<li><i className="bi bi-check-circle-fill text-success me-1"></i>Django</li>
								<li><i className="bi bi-check-circle-fill text-success me-1"></i>Angular</li>
								<li><i className="bi bi-check-circle-fill text-success me-1"></i>PostgreSQL</li>
								<li><i className="bi bi-check-circle-fill text-success me-1"></i>AWS</li>
							</ul>
						</section>

						<section id="hobby" className="mb-4">
							<h3>
								<i className="bi bi-heart-fill me-2"></i>Hobby
							</h3>
							<ul className="list-unstyled">
								<li>🚗 ドライブ</li>
								<li>🐹 ペット（モルモット）</li>
								<li>📺 アニメ鑑賞</li>
								<li>🎮 ゲーム</li>
								<li>🛠 アプリ作成</li>
							</ul>
						</section>

						<section id="contact" className="mb-4">
							<h3>
								<i className="bi bi-envelope-fill me-2"></i>Contact
							</h3>
							<ul className="list-unstyled">
								<li>
									<a href="https://x.com/Chike_Engineer" target="_blank" rel="noopener">
										<i className="bi bi-x me-1"></i>X（旧Twitter）
									</a>
								</li>
								<li>
									<i className="bi bi-envelope me-1"></i>
									Email: chiketools@gmail.com<br />
									<small className="text-muted">（お問い合わせページからも可）</small>
								</li>
							</ul>
						</section>

					</div>
				</div>
			</main>
		</>
	);
}