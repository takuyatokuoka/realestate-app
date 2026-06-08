import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

// ダミー物件データ
const DUMMY_PROPERTIES = [
  { id: 1, name: 'サンシャインマンション 301号室', rent: 85000,  area: '渋谷区',  type: '1LDK', size: 42.5 },
  { id: 2, name: 'グリーンハイツ 102号室',         rent: 65000,  area: '新宿区',  type: '1K',   size: 28.0 },
  { id: 3, name: 'ブルースカイ 205号室',            rent: 120000, area: '港区',    type: '2LDK', size: 68.0 },
  { id: 4, name: 'リバーサイドコート 401号室',      rent: 95000,  area: '江東区',  type: '2DK',  size: 52.3 },
  { id: 5, name: 'シティパレス 503号室',            rent: 75000,  area: '品川区',  type: '1LDK', size: 38.8 },
  { id: 6, name: 'フォレストヒルズ 101号室',        rent: 58000,  area: '杉並区',  type: '1K',   size: 25.5 },
  { id: 7, name: 'オーシャンビュータワー 803号室',  rent: 180000, area: '中央区',  type: '3LDK', size: 95.0 },
  { id: 8, name: 'ミッドナイトシティ 602号室',      rent: 110000, area: '千代田区', type: '2LDK', size: 61.2 },
]

export default function Properties() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await signOut()
    navigate('/login')
  }

  // 家賃を「¥85,000」形式でフォーマット
  const formatRent = (rent) =>
    `¥${rent.toLocaleString('ja-JP')}`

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

      {/* メインコンテンツ */}
      <main className="properties-main">
        <h2 className="properties-title">物件一覧</h2>
        <p className="properties-count">{DUMMY_PROPERTIES.length}件の物件が見つかりました</p>

        {/* 物件カードグリッド */}
        <div className="properties-grid">
          {DUMMY_PROPERTIES.map((property) => (
            <div key={property.id} className="property-card">
              <span className="property-type-badge">{property.type}</span>
              <p className="property-name">{property.name}</p>
              <p className="property-rent">
                {formatRent(property.rent)}
                <span>/ 月</span>
              </p>
              <div className="property-meta">
                <span className="property-area">📍 {property.area}</span>
                <span className="property-size">専有面積 {property.size}㎡</span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
