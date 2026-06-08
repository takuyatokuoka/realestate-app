import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import PropertyForm from '../components/PropertyForm'

export default function Properties() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const [properties, setProperties]   = useState([])
  const [listLoading, setListLoading] = useState(true)
  const [formLoading, setFormLoading] = useState(false)
  const [error, setError]             = useState('')

  // モーダル状態：null=非表示 / 'add'=新規登録 / 物件オブジェクト=編集
  const [modal, setModal] = useState(null)

  // -------------------------------------------------------
  // SELECT：ログインユーザーの物件一覧を取得
  // RLSにより他ユーザーのデータは自動的に除外される
  // -------------------------------------------------------
  const fetchProperties = useCallback(async () => {
    setListLoading(true)
    setError('')

    const { data, error } = await supabase
      .from('properties')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setError('物件の取得に失敗しました：' + error.message)
    } else {
      setProperties(data)
    }
    setListLoading(false)
  }, [])

  useEffect(() => {
    fetchProperties()
  }, [fetchProperties])

  // -------------------------------------------------------
  // INSERT：物件を新規登録
  // -------------------------------------------------------
  const handleAdd = async (formData) => {
    setFormLoading(true)
    setError('')

    const { error } = await supabase
      .from('properties')
      .insert({ ...formData, user_id: user.id })

    if (error) {
      setError('登録に失敗しました：' + error.message)
    } else {
      setModal(null)
      await fetchProperties()
    }
    setFormLoading(false)
  }

  // -------------------------------------------------------
  // UPDATE：物件情報を更新
  // -------------------------------------------------------
  const handleUpdate = async (formData) => {
    setFormLoading(true)
    setError('')

    const { error } = await supabase
      .from('properties')
      .update(formData)
      .eq('id', modal.id)

    if (error) {
      setError('更新に失敗しました：' + error.message)
    } else {
      setModal(null)
      await fetchProperties()
    }
    setFormLoading(false)
  }

  // -------------------------------------------------------
  // DELETE：物件を削除（確認ダイアログあり）
  // -------------------------------------------------------
  const handleDelete = async (id, name) => {
    if (!window.confirm(`「${name}」を削除してよろしいですか？`)) return

    setError('')

    const { error } = await supabase
      .from('properties')
      .delete()
      .eq('id', id)

    if (error) {
      setError('削除に失敗しました：' + error.message)
    } else {
      await fetchProperties()
    }
  }

  const handleSignOut = async () => {
    await signOut()
    navigate('/login')
  }

  // 家賃を「¥85,000」形式でフォーマット
  const formatRent = (rent) => `¥${rent.toLocaleString('ja-JP')}`

  return (
    <div className="properties-layout">
      {/* ヘッダー */}
      <header className="properties-header">
        <h1>不動産管理アプリ</h1>
        <div className="header-user">
          <span className="user-email">{user?.email}</span>
          <button className="btn-logout" onClick={handleSignOut}>
            ログアウト
          </button>
        </div>
      </header>

      <main className="properties-main">
        {/* タイトル＋新規登録ボタン */}
        <div className="properties-toolbar">
          <div>
            <h2 className="properties-title">物件一覧</h2>
            {!listLoading && (
              <p className="properties-count">
                {properties.length}件の物件が登録されています
              </p>
            )}
          </div>
          <button className="btn-add" onClick={() => { setError(''); setModal('add') }}>
            ＋ 物件を登録
          </button>
        </div>

        {/* エラーメッセージ */}
        {error && <p className="error-msg">{error}</p>}

        {/* 物件リスト */}
        {listLoading ? (
          <p className="list-message">読み込み中...</p>
        ) : properties.length === 0 ? (
          <p className="list-message">
            物件が登録されていません。「物件を登録」から追加してください。
          </p>
        ) : (
          <div className="properties-grid">
            {properties.map((property) => (
              <div key={property.id} className="property-card">
                <span className="property-type-badge">{property.layout}</span>
                <p className="property-name">{property.name}</p>
                <p className="property-rent">
                  {formatRent(property.rent)}
                  <span>/ 月</span>
                </p>
                <div className="property-meta">
                  <span className="property-area">📍 {property.area}</span>
                </div>

                {/* 編集・削除ボタン */}
                <div className="property-actions">
                  <button
                    className="btn-edit"
                    onClick={() => { setError(''); setModal(property) }}
                  >
                    編集
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(property.id, property.name)}
                  >
                    削除
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* 新規登録モーダル */}
      {modal === 'add' && (
        <PropertyForm
          onSubmit={handleAdd}
          onClose={() => setModal(null)}
          loading={formLoading}
        />
      )}

      {/* 編集モーダル（物件オブジェクトが入っているとき） */}
      {modal && modal !== 'add' && (
        <PropertyForm
          initial={modal}
          onSubmit={handleUpdate}
          onClose={() => setModal(null)}
          loading={formLoading}
        />
      )}
    </div>
  )
}
