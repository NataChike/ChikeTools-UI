import type { ContactRequest } from "../types/contact";

export async function ContactApi(formData: ContactRequest) {
    try {
        const response = await fetch("http://localhost:8000/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail || "送信エラー");
        }
        return await response.json();
    } catch (err) {
        console.error("お問い合わせ送信失敗:", err);
        throw err;
    }
}