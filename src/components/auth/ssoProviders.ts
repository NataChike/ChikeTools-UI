export type SsoProviderConfig = {
    // Supabase に渡す provider 識別子。
    // LINE は Supabase の組み込みプロバイダーに無いため、
    // 「Custom OAuth/OIDC Providers」機能で登録した識別子 (custom:line) を使う。
    // supabase-js の型定義がまだ custom: プレフィックスに対応していないため、
    // 呼び出し側で `as Provider` にキャストして使う。
    id: string
    label: string
    icon: string // bootstrap-icons のクラス名（無い場合は空文字）
    className: string
}

export const SSO_PROVIDERS: SsoProviderConfig[] = [
    { id: 'google', label: 'Google', icon: 'google.jpg', className: 'sso-btn-google' },
    // Supabaseの新しいX/Twitter (OAuth 2.0) プロバイダー。
    // 旧来の 'twitter' (OAuth 1.0a) は非推奨のため使わない。
    // { id: 'x', label: 'X', icon: 'bi-twitter-x', className: 'sso-btn-x' },
    { id: 'custom:line', label: 'LINE', icon: 'line.png', className: 'sso-btn-line' },
]
