import { useState } from "react";
import { Helmet } from 'react-helmet-async'
import type { ContactRequest } from "../../types/contact";
import { ContactApi } from "../../api/contact-api";

export default function Contact() {
    const [form, setForm] = useState<ContactRequest>({ name: "", email: "", subject: "", message: "" });
    const [status, setStatus] = useState("");
    const [errors, setErrors] = useState<{ email?: string; subject?: string; message?: string }>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });

        if (errors[e.target.name as keyof typeof errors]) {
            setErrors({ ...errors, [e.target.name]: undefined });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // バリデーション
        const newErrors: typeof errors = {};
        if (!form.email) newErrors.email = "メールアドレスは必須です";
        if (!form.subject) newErrors.subject = "件名は必須です";
        if (!form.message) newErrors.message = "お問い合わせ内容は必須です";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setStatus("必須項目をすべて入力してください");
            return;
        }

        try {
            const result = await ContactApi(form);
            setStatus(result.message);
            setForm({ name: "", email: "", subject: "", message: "" });
        } catch (err) {
            setStatus("送信に失敗しました");
        }
    };
    return (
        <>
            <Helmet>
                <title>お問い合わせ | ちけの便利ツール</title>
                <meta name="description" content="ちけの便利ツールのお問い合わせページです。" />
                <link rel="canonical" href="https://chiketools.com/contact" />
            </Helmet>
            <div className="contact-container">
                <div className="row justify-content-center">
                    <div className="col-12 col-md-8 col-lg-6">
                        <h2 className="mb-3">お問い合わせ</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">お名前 <span className="text-muted small">(任意)</span></label>
                                <input className="form-control" name="name" placeholder="例：田中 太郎" value={form.name} onChange={handleChange} />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="email" className="form-label">メールアドレス <span className="text-danger">*</span></label>
                                <input className="form-control" name="email" placeholder="you@example.com" value={form.email} onChange={handleChange} />
                                {errors.email && <small className="text-danger">{errors.email}</small>}
                            </div>
                            <div className="mb-3">
                                <label htmlFor="subject" className="form-label">件名 <span className="text-danger">*</span></label>
                                <input className="form-control" name="subject" placeholder="件名を入力" value={form.subject} onChange={handleChange} />
                                {errors.subject && <small className="text-danger">{errors.subject}</small>}
                            </div>
                            <div className="mb-3">
                                <label htmlFor="message" className="form-label">お問い合わせ内容 <span className="text-danger">*</span></label>
                                <textarea className="form-control" placeholder="詳細を入力してください" name="message" value={form.message} onChange={handleChange} />
                                {errors.message && <small className="text-danger">{errors.message}</small>}
                            </div>
                            <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                                <a href="/" className="btn btn-outline-secondary">戻る</a>
                                <button type="submit" className="btn btn-primary">送信する</button>
                            </div>
                            <p className="mt-2">{status}</p>
                        </form>
                        <hr className="my-4" />
                        <div>
                            <h6>注意事項</h6>
                            <p className="small text-muted mb-0">※ 個人情報はプライバシーポリシーに従って取り扱います。返信には時間がかかる場合があります。</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}