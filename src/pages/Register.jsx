import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const { signUp, user } = useAuth()

  // 既にログイン済みの場合は物件一覧へリダイレクト
  if (user) return <Navigate to="/properties" replace />

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // パスワードの最低文字数チェック
    if (password.length < 6) {
      setError('パスワードは6文字以上で入力してください')
      return
    }

    setLoading(true)
    const { error } = await signUp(email, password)

    if (error) {
      setError('会員登録に失敗しました。もう一度お試しください')
    } else {
      // Supabaseはデフォルトで確認メールを送信するため成功メッセージを表示
      setSuccess(true)
    }
    setLoading(false)
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>会員登録</h1>

        {error && <p className="error-msg">{error}</p>}

        {success ? (
          <div className="success-msg">
            確認メールを送信しました。メール内のリンクをクリックして登録を完了してください。
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">メールアドレス</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@mail.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">パスワード（6文字以上）</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="パスワードを入力"
                required
              />
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? '登録中...' : '会員登録'}
            </button>
          </form>
        )}

        <p className="auth-link">
          既にアカウントをお持ちの方は <Link to="/login">ログイン</Link>
        </p>
      </div>
    </div>
  )
}
