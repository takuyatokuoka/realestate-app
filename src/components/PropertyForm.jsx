import { useState } from 'react'

// 間取りの選択肢
const LAYOUT_OPTIONS = ['1K', '1DK', '1LDK', '2K', '2DK', '2LDK', '3LDK', '4LDK以上']

/**
 * 物件の新規登録・編集に使う共通フォーム（モーダル形式）
 * initial が渡された場合は編集モード、なければ新規登録モード
 */
export default function PropertyForm({ initial, onSubmit, onClose, loading }) {
  const [form, setForm] = useState({
    name:   initial?.name   ?? '',
    rent:   initial?.rent   ?? '',
    area:   initial?.area   ?? '',
    layout: initial?.layout ?? '1K',
  })

  const isEdit = Boolean(initial)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // rentは数値に変換して渡す
    onSubmit({ ...form, rent: Number(form.rent) })
  }

  return (
    // オーバーレイをクリックしてもモーダルを閉じる
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h2>{isEdit ? '物件を編集' : '物件を新規登録'}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">物件名</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="例：サンシャインマンション 301号室"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="rent">家賃（円）</label>
            <input
              id="rent"
              name="rent"
              type="number"
              value={form.rent}
              onChange={handleChange}
              placeholder="例：85000"
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="area">エリア</label>
            <input
              id="area"
              name="area"
              type="text"
              value={form.area}
              onChange={handleChange}
              placeholder="例：渋谷区"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="layout">間取り</label>
            <select id="layout" name="layout" value={form.layout} onChange={handleChange}>
              {LAYOUT_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose} disabled={loading}>
              キャンセル
            </button>
            <button type="submit" className="btn-primary modal-btn-submit" disabled={loading}>
              {loading ? '保存中...' : isEdit ? '更新する' : '登録する'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
