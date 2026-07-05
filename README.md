# useMemo 動作検証アプリ

Spring Boot + React + Material UI による `useMemo` / `React.memo` の効果を**3タブで比較検証**するデモアプリです。

---

## 実験目的と背景

Reactでは親コンポーネントが再レンダリングされると、デフォルトで子コンポーネントも全て再レンダリングされる。  
明細テーブルのような「50行 × 20入力コンポーネント」という重い構成では、1項目を変更するだけで全行が再描画されパフォーマンスが著しく低下する。

本アプリではその現象を数値（再render数カウンター）で可視化し、`useMemo` / `React.memo` の効果を体感で確認することを目的としている。

---

## 画面構成

```
┌─────────────────────────────────────────────────────────────┐
│  🔬 useMemo 動作検証  [+1][+10][リロード] [App再render: N]  │
├──────────────┬───────────────────┬──────────────────────────┤
│ ①useMemoなし│ ②useMemoあり     │ ③useMemo+クリック編集   │
├─────────────────────────────────────────────────────────────┤
│  📋 受注ヘッダー（10項目）                                   │
├─────────────────────────────────────────────────────────────┤
│  📦 受注明細テーブル（20項目 × 50行）                       │
│     ・各行に「再render数」カウンターを表示                   │
│     ・Tab①②: 常時20入力コンポーネント                       │
│     ・Tab③: 通常ラベル → 行クリックで入力切替              │
├─────────────────────────────────────────────────────────────┤
│  📊 金額(A) 合計パネル（Σ 単価 × 数量）                     │
└─────────────────────────────────────────────────────────────┘
```

---

## 3タブの違い

| タブ | 実装 | 明細行の表示 | 狙い |
|---|---|---|---|
| ① useMemo なし | 素のコンポーネント | 常時20入力コンポーネント | 全行再レンダリングの重さを体感 |
| ② useMemo あり | React.memo + useMemo | 常時20入力コンポーネント | 変更行のみ再レンダリングされることを確認 |
| ③ useMemo + クリック編集 | React.memo + useMemo + 編集切替 | 通常はラベル / クリックで入力 | コンポーネント数自体を減らすアプローチの効果確認 |

---

## 明細 20 入力コンポーネント一覧

| # | フィールド | 入力種別 | 説明 |
|---|---|---|---|
| ① | 単価 | TextField（数値） | 計算元その1 |
| ② | 数量 | TextField（数値） | 計算元その2 |
| ③ | 金額A | 読み取り専用 | 単価×数量（useMemoで計算） |
| ④ | 商品コード | TextField（文字） | |
| ⑤ | 商品名 | TextField（文字） | |
| ⑥ | ロット番号 | TextField（文字） | |
| ⑦ | シリアルNo | TextField（文字） | |
| ⑧ | 備考 | TextField（文字） | |
| ⑨ | 出荷日 | TextField（date） | |
| ⑩ | 有効期限 | TextField（date） | |
| ⑪ | 倉庫コード | Select | 第1〜4倉庫/外部 |
| ⑫ | 税区分 | Select | 課税/軽減/非課税 |
| ⑬ | 単位 | Select | 個/箱/ケース/kg |
| ⑭ | 色コード | Select | 赤/青/緑/白/黒 |
| ⑮ | サイズ | Select | XS/S/M/L/XL |
| ⑯ | 産地 | Select | 国内/中国/米国/EU |
| ⑰ | ステータス | Select | 有効/保留/キャンセル |
| ⑱ | オプションフラグ | Checkbox | |
| ⑲ | 保証フラグ | Checkbox | |
| ⑳ | 行No | 固定表示 | |

---

## 実験手順と期待結果

### 実験1：単価を1行だけ変更する

| タブ | 再render数の変化 | 重さ |
|---|---|---|
| ① useMemo なし | **全50行が+1** | 重い |
| ② useMemo あり | **変更した1行だけ+1** | 軽い |
| ③ クリック編集 | ラベル行は変化なし / 編集行は+1 | 最も軽い |

### 実験2：明細を1件追加する（+1ボタン）

| タブ | 再render数の変化 |
|---|---|
| ① useMemo なし | 全行でカウントが増える（追加のたびに全行走査） |
| ② useMemo あり | 追加行だけが初回レンダリング。既存行は影響なし |
| ③ クリック編集 | ② と同様（ラベル表示のためさらに軽量） |

### 実験3：Tab③でクリック編集切替（前後±1行範囲）

1. 初期状態：全行がラベル表示（コンポーネント数が最小）
2. 行をクリック → **クリック行（●）＋前行（↑）＋後行（↓）の計3行が入力モードに切替**
3. 同じ行を再クリック → 中心は変わらないため **再レンダリングなし**
4. 別の行をクリック → 中心が移動し、**旧範囲3行 + 新範囲3行だけが再レンダリング**される
5. 範囲外の行は React.memo により完全にスキップされる

| 行の状態 | アイコン | 背景色 | 表示内容 |
|---|---|---|---|
| focus（中心行） | ● | 濃い青 | 20入力コンポーネント |
| prev（前行） | ↑ | 薄い青 | 20入力コンポーネント |
| next（後行） | ↓ | 薄い青 | 20入力コンポーネント |
| none（範囲外） | — | 白 | ラベルのみ |

### 実験4：合計パネルの再レンダリング

- Tab①：毎レンダリングのたびに全件 `reduce` 計算が走る
- Tab②③：`useMemo` により `details` 配列が変わったときだけ再計算

---

## 技術的な解説

### なぜ Tab① は重いのか

```
親(App) → setDetails() → 再レンダリング
  ↓
DetailTable → 再レンダリング
  ↓
DetailRowWithoutMemo × 100行 → 全て再レンダリング（React.memo なし）
  ↓
行ごとに 20 個の入力コンポーネントが再評価される
= 合計 100行 × 20項目 = 2000 コンポーネント が毎回再評価
```

### なぜ Tab② は軽いのか

```
親(App) → setDetails() → 再レンダリング
  ↓
DetailTable → 再レンダリング
  ↓
DetailRowWithMemo（React.memo） → props が変わった行のみ再レンダリング
  ↓
変更した1行だけ 20 コンポーネントが再評価
```

### なぜ Tab③ はさらに軽いのか

```
通常時：
  DetailRowClickEdit → ラベル表示のみ（入力コンポーネントなし）
  = コンポーネント数が最小、レンダリングコストが最小

クリック時（中心行 ± 1 の3行のみ）：
  editRole = focus / prev / next の行 → 20 入力コンポーネントに切替
  React.memo により他の行は再レンダリングなし

別の行をクリックしたとき：
  旧範囲3行 (editRole が変化: focus/prev/next → none) → 再レンダリング
  新範囲3行 (editRole が変化: none → focus/prev/next) → 再レンダリング
  それ以外  (editRole = none のまま)                   → スキップ
```

---

## useCallback を使った関数の安定化

`React.memo` が効果を発揮するためには、`onChange` などの関数 props も毎回同じ参照である必要がある。  
本アプリでは `useCallback` を使って関数の参照を安定化させている。

```typescript
// ❌ これは毎レンダリングで新しい関数が生成される
const handleChange = (updated: OrderDetail) => { ... };

// ✅ useCallback で参照を安定化
const handleChange = useCallback((updated: OrderDetail) => {
  setDetails(prev => prev.map(d => d.detailId === updated.detailId ? updated : d));
}, []);
```

---

## プロジェクト構成

```
ReactMemo/
├── backend/                          # Spring Boot (Java 17)
│   └── src/main/java/com/demo/memo/
│       ├── MemoApplication.java
│       ├── controller/OrderController.java
│       ├── model/
│       │   ├── OrderHeader.java
│       │   ├── OrderDetail.java
│       │   └── OrderResponse.java
│       └── service/OrderService.java
│
├── frontend/                         # React 18 + TypeScript + MUI v6
│   └── src/
│       ├── types/order.ts            # 型定義 + 選択肢定数
│       ├── api/orderApi.ts           # APIクライアント + ダミーデータ生成
│       ├── components/
│       │   ├── DetailFields.tsx      # 20入力コンポーネント定義（ラベル/入力 切替）
│       │   ├── DetailRowWithoutMemo.tsx  # Tab①: useMemo なし
│       │   ├── DetailRowWithMemo.tsx     # Tab②: React.memo + useMemo
│       │   ├── DetailRowClickEdit.tsx    # Tab③: クリック編集 + useMemo
│       │   ├── DetailTable.tsx       # 明細テーブル（3モード対応）
│       │   ├── HeaderTable.tsx       # ヘッダーテーブル
│       │   └── SummaryPanel.tsx      # 合計パネル
│       └── App.tsx                   # 3タブ メイン画面
│
├── start.bat                         # Spring Boot + React 両方起動
├── start-frontend-only.bat           # React のみ起動（バックエンド不要）
└── stop.bat                          # ポート 3000/8080 停止
```

---

## 環境構築（初回セットアップ）

### 必要なインストール

| ツール | 用途 | 確認コマンド | 推奨バージョン |
|---|---|---|---|
| Git | clone / push | `git --version` | 2.x 以上 |
| Node.js | React の実行 | `node --version` | 18 以上（LTS推奨） |
| npm | パッケージ管理（Node に同梱） | `npm --version` | 9 以上 |
| Java JDK | Spring Boot の実行 | `java -version` | 17 以上 |
| Maven | Spring Boot のビルド | `mvn -v` | 3.8 以上 |

> **フロントエンドのみ試す場合** は Git + Node.js + npm の3つだけで動作します。  
> バックエンド未接続でも画面はローカルダミーデータ（50件）で動きます。

### ダウンロード先

- Git : https://git-scm.com/
- Node.js : https://nodejs.org/  （LTS 版を推奨）
- Java JDK : https://adoptium.net/  （Temurin 17 推奨）
- Maven : https://maven.apache.org/download.cgi

### clone からの手順

```bash
# 1. リポジトリを取得
git clone https://github.com/hiroki-K0517/ReactMemo260705.git
cd ReactMemo260705

# 2. フロントエンドの依存パッケージをインストール（初回のみ）
cd frontend
npm install
cd ..
```

インストール後は下記「起動方法」のバッチをダブルクリックするだけで動きます。

---

## 起動方法

### フロントエンドのみ（バックエンド不要・ローカルダミーデータで動作）

```
start-frontend-only.bat をダブルクリック
```

または

```bash
cd frontend
npm start
```

### フルスタック起動

```
start.bat をダブルクリック
```

または

```bash
# ターミナル1
cd backend
mvn spring-boot:run

# ターミナル2
cd frontend
npm start
```

ブラウザで `http://localhost:3000` を開く。

### 停止

```
stop.bat をダブルクリック
```

---

## 技術スタック

| 分類 | 技術 |
|---|---|
| バックエンド | Spring Boot 3.2, Java 17 |
| フロントエンド | React 18, TypeScript |
| UI ライブラリ | Material UI v6 |
| HTTP クライアント | axios |
| 最適化技術 | `React.memo`, `useMemo`, `useCallback` |
