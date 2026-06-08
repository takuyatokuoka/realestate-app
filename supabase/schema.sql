-- =============================================
-- 不動産管理アプリ：propertiesテーブル定義
-- Supabaseダッシュボード > SQL Editor で実行する
-- =============================================

-- propertiesテーブルの作成
CREATE TABLE IF NOT EXISTS properties (
  id         UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id    UUID        REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name       TEXT        NOT NULL,
  rent       INTEGER     NOT NULL CHECK (rent > 0),
  area       TEXT        NOT NULL,
  layout     TEXT        NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Row Level Security（行レベルセキュリティ）を有効化
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;

-- SELECT：自分が登録した物件のみ取得できる
CREATE POLICY "自分の物件のみ参照可能"
  ON properties FOR SELECT
  USING (auth.uid() = user_id);

-- INSERT：user_idが自分のIDと一致する物件のみ登録できる
CREATE POLICY "自分の物件のみ登録可能"
  ON properties FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- UPDATE：自分が登録した物件のみ更新できる
CREATE POLICY "自分の物件のみ更新可能"
  ON properties FOR UPDATE
  USING (auth.uid() = user_id);

-- DELETE：自分が登録した物件のみ削除できる
CREATE POLICY "自分の物件のみ削除可能"
  ON properties FOR DELETE
  USING (auth.uid() = user_id);
