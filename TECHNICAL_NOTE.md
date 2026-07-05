# 技術解説：ラベル／入力切替 と Tabキーによる行変化検知

対象ファイル：
- `frontend/src/components/DetailFields.tsx`
- `frontend/src/components/DetailRowClickEdit.tsx`
- `frontend/src/components/DetailTable.tsx`

---

## 1. ラベル表示と入力コンポーネントの切替

### 1-1. 設計の考え方

テーブルの明細行には「常に入力フィールドを表示する」方法と「普段はラベルだけ表示して、操作時だけ入力に切り替える」方法がある。

後者のアプローチでは、**表示しているコンポーネントの数が少ない**。  
コンポーネントの数が少ないということは、Reactがレンダリング時に比較する対象が少ないということで、再レンダリングのコストが下がる。これがTab③の実験ポイントになっている。

```
■ 常時入力モード（Tab①②）
  行1: [TextField][TextField][Select][Select]...(20個)
  行2: [TextField][TextField][Select][Select]...(20個)
  行3: [TextField][TextField][Select][Select]...(20個)
  → 50行 × 20コンポーネント = 1,000個が常に存在

■ ラベル/入力切替モード（Tab③）
  行1: テキスト  テキスト  テキスト ...(ラベル = 軽量)
  行2: [TextField][TextField][Select]...(編集中 = 20コンポーネント)
  行3: テキスト  テキスト  テキスト ...(ラベル = 軽量)
  → 入力コンポーネントは最大3行分（±1行の範囲）だけ
```

---

### 1-2. `DetailFields.tsx` — フィールドの2モード実装

各フィールドコンポーネントは `editing: boolean` を受け取り、  
`true` なら入力コンポーネントを、`false` ならラベルを返す。

```tsx
// ① 単価フィールドの例
export const UnitPriceField: React.FC<{
  value: number;
  editing: boolean;      // ← この1フラグで表示を切り替える
  onChange: (v: number) => void;
}> = ({ value, editing, onChange }) =>
  editing ? (
    // editing=true → 入力コンポーネント（TextField）
    <TextField
      type="number"
      size="small"
      value={value}
      onChange={e => onChange(Number(e.target.value))}
      slotProps={{ htmlInput: { style: { textAlign: 'right', width: 80 } } }}
    />
  ) : (
    // editing=false → ラベル（Typography）
    <LabelCell value={value.toLocaleString()} />
  );
```

**ポイント：** `editing` が `false` のとき返しているのは `<Typography>` だけ。  
`TextField` が持つ `input` 要素・フォーカスリング・イベントハンドラ等が一切存在しなくなる。

---

### 1-3. ラベル表示用の `LabelCell` コンポーネント

```tsx
const LabelCell: React.FC<{
  value: string | number | boolean;
  tooltip?: string;
}> = ({ value, tooltip }) => {
  // boolean は ✓ / − に変換して表示
  const text = typeof value === 'boolean'
    ? (value ? '✓' : '−')
    : String(value ?? '');

  return tooltip ? (
    <Tooltip title={tooltip} placement="top">
      <Typography sx={LABEL_STYLE} component="span">{text}</Typography>
    </Tooltip>
  ) : (
    <Typography sx={LABEL_STYLE} component="span">{text}</Typography>
  );
};
```

Select（プルダウン）の場合は、選択肢コードをラベル文字列に変換して表示する。

```tsx
// 例: warehouseCode = "WH-01" → "第1倉庫" と表示
const labelOf = (
  options: { value: string; label: string }[],
  val: string
) => options.find(o => o.value === val)?.label ?? val;

// 倉庫フィールドの例
export const WarehouseField = ({ value, editing, onChange }) =>
  editing ? (
    <Select value={value} onChange={e => onChange(e.target.value)} ...>
      {WAREHOUSE_OPTIONS.map(o => <MenuItem ...>{o.label}</MenuItem>)}
    </Select>
  ) : (
    // "WH-01" ではなく "第1倉庫" と表示
    <LabelCell value={labelOf(WAREHOUSE_OPTIONS, value)} />
  );
```

---

### 1-4. `DetailRowClickEdit.tsx` — 行レベルでの editing 制御

行コンポーネントは親から `editRole` という役割を受け取る。  
`editRole !== 'none'` のとき `isEditing = true` となり、全フィールドに渡す。

```tsx
const isEditing = editRole !== 'none';
//  editRole === 'focus' → isEditing = true  (中心行)
//  editRole === 'prev'  → isEditing = true  (前行)
//  editRole === 'next'  → isEditing = true  (後行)
//  editRole === 'none'  → isEditing = false (ラベル表示)

// 全フィールドに isEditing を渡す
<UnitPriceField  value={detail.unitPrice}  editing={isEditing} onChange={...} />
<QuantityField   value={detail.quantity}   editing={isEditing} onChange={...} />
<WarehouseField  value={detail.warehouseCode} editing={isEditing} onChange={...} />
// ... 全20項目同様
```

`editRole` が変わると `isEditing` が変わり、コンポーネントの種類（`TextField` vs `Typography`）が変わる。これが「ラベル ↔ 入力」の切替の実体。

---

### 1-5. `DetailTable.tsx` — `editRole` の計算

テーブル全体で `focusedIndex`（中心行のインデックス）を1つの state で管理し、各行に `editRole` を計算して渡す。

```tsx
const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

const getEditRole = useCallback(
  (rowIndex: number): EditRole => {
    if (focusedIndex === null) return 'none';        // 未選択 → 全行ラベル
    if (rowIndex === focusedIndex)     return 'focus'; // 中心行
    if (rowIndex === focusedIndex - 1) return 'prev';  // 1つ前
    if (rowIndex === focusedIndex + 1) return 'next';  // 1つ後
    return 'none';                                   // それ以外 → ラベル
  },
  [focusedIndex]  // focusedIndex が変わったときだけ再計算
);
```

`focusedIndex` が変化したとき、`getEditRole` の結果が変わるのは最大6行（旧範囲3行 + 新範囲3行）だけ。  
React.memo によって、`editRole` が変わらない他の行は再レンダリングをスキップする。

---

## 2. Tabキーによる行変化の検知

### 2-1. 課題

Tabキーでフォーカスを次の入力フィールドに移動したとき、その入力フィールドが別の行にあれば `focusedIndex` を更新したい。  
しかし、Tabキーは通常のキーボードナビゲーションとして処理されるため `onKeyDown` で `e.key === 'Tab'` を取ることは難しい（`preventDefault` しないと本来の動作が壊れる）。

また、`TableContainer` 全体に `onKeyDown` を置くと、その中の `TextField` や `Select` の入力操作にも反応してしまい、バグの原因になる。

### 2-2. 解決策：`<tr>` の `onFocus` イベントを使う

Tabキーでフォーカスが別の行の入力フィールドに移ると、ブラウザは **フォーカスが移った要素の祖先にも `focus` イベントをバブルアップ**させる（これを「フォーカスのバブリング」という）。

```
入力フィールド(input)にフォーカスが来る
    ↓ focusイベントがバブルアップ
td にも focus イベントが届く
    ↓
tr にも focus イベントが届く  ← ここで検知できる
    ↓
tbody, table, div ...
```

この仕組みを利用して、`<tr>` の `onFocus` に検知処理を仕込む。

---

### 2-3. 実装：`DetailRowClickEdit.tsx` の `onFocus`

```tsx
<TableRow
  onFocus={(e) => {
    // ── 同じ tr 内でのフォーカス移動はスキップ ──
    // 例: 同じ行の input → select にTabで移動した場合
    //   e.relatedTarget = 元の input（同じ tr の中）
    //   e.currentTarget = この tr
    //   → tr.contains(relatedTarget) === true → 何もしない
    const tr = e.currentTarget;
    if (tr.contains(e.relatedTarget as Node)) return;

    // ── 別の行からフォーカスが来た場合 ──
    // e.relatedTarget = 前の行の input（別の tr の中）
    // → tr.contains(relatedTarget) === false → 行を更新
    onRowFocus(rowIndex);
  }}
>
```

**`e.relatedTarget`** とは「フォーカスが移る前にフォーカスがあった要素」のこと。

```
before: 行2の input[商品名] にフォーカス
  Tab を押す
after:  行3の input[単価] にフォーカス

  → 行3 の <tr onFocus> が発火
  → e.relatedTarget = 行2の input[商品名]
  → e.currentTarget = 行3 の <tr>
  → tr.contains(行2のinput) === false
  → onRowFocus(2)  ← 行3のインデックス(0始まりで2)
```

```
before: 行3の input[単価] にフォーカス
  Tab を押す
after:  行3の input[数量] にフォーカス（同じ行内移動）

  → 行3 の <tr onFocus> が発火
  → e.relatedTarget = 行3の input[単価]
  → e.currentTarget = 行3 の <tr>
  → tr.contains(行3の単価input) === true
  → return（何もしない）← 不要な focusedIndex 更新を防ぐ
```

---

### 2-4. `onRowFocus` を `useCallback` で安定化する理由

```tsx
// DetailTable.tsx
const handleRowFocus = useCallback(
  (rowIndex: number) => {
    setFocusedIndex(rowIndex);
  },
  []  // 依存配列が空 → 関数の参照が変わらない
);
```

`DetailRowClickEdit` は `React.memo` でラップされているため、props が変わらない行は再レンダリングをスキップする。  
もし `handleRowFocus` が毎レンダリングで新しい関数として作られると、全行に渡る props が毎回「変化あり」と判定され、React.memo の効果がなくなる。

`useCallback` で関数参照を安定させることで、React.memo が正しく機能する。

```
setFocusedIndex → DetailTable が再レンダリング
    ↓
handleRowFocus の参照は変わっていない（useCallback）
    ↓
EditRole が変わらない行は props が変わっていない
    ↓
React.memo がスキップ → 再レンダリングされない ✅
```

---

### 2-5. ナビゲーションボタンのキー操作と入力干渉の分離

当初 `TableContainer` 全体に `tabIndex={0}` と `onKeyDown` を設定していたが、これが入力フィールドのクリック時にフォーカスを奪うバグを引き起こしていた。

```
❌ バグのあった実装
<TableContainer tabIndex={0} onKeyDown={handleKeyDown}>
  ...
  <TextField />  ← クリックすると TableContainer がフォーカスを奪う
</TableContainer>
```

修正後は `TableContainer` からキーハンドラを完全に除去し、ナビゲーションボタン群を囲む `Stack` にのみキーハンドラを設置した。

```tsx
✅ 修正後の実装
// TableContainer にはキーハンドラなし
<TableContainer ref={containerRef} sx={{ maxHeight: 420 }}>
  ...
</TableContainer>

// ↑↓ボタンにフォーカスがある時だけ ↑↓キーが効く
<Stack onKeyDown={handleNavKeyDown}>
  <IconButton onClick={() => moveFocus(focusedIndex - 1)}>↑</IconButton>
  <IconButton onClick={() => moveFocus(focusedIndex + 1)}>↓</IconButton>
</Stack>
```

これにより：
- テーブル内の `TextField` / `Select` / `Checkbox` は通常通り入力できる
- ↑↓ボタンにフォーカスがある状態でキーを押すと行移動できる
- Tabキーによる行またぎは `<tr onFocus>` が検知して処理する

---

## 3. 全体のデータフロー

```
【Tabキーで行3 → 行4に移動した場合】

ブラウザが Tabキーを処理
    ↓
行4 の input[単価] にフォーカスが移る
    ↓
focusイベントが tr までバブルアップ
    ↓
行4 の <TableRow onFocus> 発火
    ↓
e.relatedTarget = 行3 の input（別の tr）
→ tr.contains(e.relatedTarget) = false
    ↓
onRowFocus(3)  ← 行4のインデックス
    ↓
DetailTable: setFocusedIndex(3)
    ↓
DetailTable が再レンダリング
    ↓
getEditRole が再計算される

  旧状態 focusedIndex=2:
    行2 = prev  → none  (再レンダリング)
    行3 = focus → none  (再レンダリング)
    行4 = next  → focus (再レンダリング)

  新状態 focusedIndex=3:
    行3 = none  → none  ※すでに none なので変化なし
    行4 = focus
    行5 = next  → next  (再レンダリング)

  実際に再レンダリングされる行:
    行2 (prev→none), 行3 (focus→none), 行4 (next→focus), 行5 (none→next)
    = 最大4行のみ、それ以外はスキップ ✅
```

---

## 4. ファイル別の責務まとめ

| ファイル | 役割 |
|---|---|
| `DetailFields.tsx` | 各フィールドの「ラベル表示」と「入力コンポーネント」を `editing` 1フラグで切替 |
| `DetailRowClickEdit.tsx` | 行レベルで `editRole` を受け取り `isEditing` に変換して各フィールドに渡す。`onFocus` でTabキーによる行移動を検知して親に通知 |
| `DetailTable.tsx` | `focusedIndex` を State で保持し `editRole` を計算して各行に配布。ナビゲーションボタンとクリックハンドラで `focusedIndex` を更新 |
