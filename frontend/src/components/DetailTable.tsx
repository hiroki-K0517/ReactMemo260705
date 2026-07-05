import React, { useState, useCallback, useEffect, useRef } from 'react';
import {
  Box, Chip, IconButton, Paper, Stack, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Tooltip, Typography,
} from '@mui/material';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import FirstPageIcon from '@mui/icons-material/FirstPage';
import LastPageIcon from '@mui/icons-material/LastPage';
import { OrderDetail } from '../types/order';
import DetailRowWithoutMemo from './DetailRowWithoutMemo';
import DetailRowWithMemo from './DetailRowWithMemo';
import DetailRowClickEdit from './DetailRowClickEdit';

export type DetailMode = 'no-memo' | 'with-memo' | 'click-edit';

/**
 * クリック編集で行が取る役割。
 *   focus : 中心行（入力モード・濃い青）
 *   prev  : 中心行の1つ前（入力モード・薄い青）
 *   next  : 中心行の1つ後（入力モード・薄い青）
 *   none  : ラベル表示のみ
 */
export type EditRole = 'focus' | 'prev' | 'next' | 'none';

interface Props {
  details: OrderDetail[];
  mode: DetailMode;
  onDetailChange: (updated: OrderDetail) => void;
  onAddDetail: () => void;
}

const COLUMNS = [
  { label: '再render', width: 50 },
  { label: '行No', width: 40 },
  { label: '①単価', width: 90 },
  { label: '②数量', width: 70 },
  { label: '③金額A', width: 90 },
  { label: '④商品CD', width: 100 },
  { label: '⑤商品名', width: 120 },
  { label: '⑥ロットNo', width: 110 },
  { label: '⑦シリアル', width: 110 },
  { label: '⑧備考', width: 130 },
  { label: '⑨出荷日', width: 130 },
  { label: '⑩有効期限', width: 130 },
  { label: '⑪倉庫', width: 90 },
  { label: '⑫税区分', width: 90 },
  { label: '⑬単位', width: 80 },
  { label: '⑭色', width: 80 },
  { label: '⑮サイズ', width: 70 },
  { label: '⑯産地', width: 80 },
  { label: '⑰状態', width: 100 },
  { label: '⑱OP', width: 50 },
  { label: '⑲保証', width: 50 },
];

const modeColor: Record<DetailMode, string> = {
  'no-memo':    '#e65100',
  'with-memo':  '#2e7d32',
  'click-edit': '#1565c0',
};

const modeLabel: Record<DetailMode, string> = {
  'no-memo':    '❌ useMemo なし  — 全行が常に入力コンポーネント',
  'with-memo':  '✅ useMemo あり  — 全行が常に入力コンポーネント',
  'click-edit': '✅ useMemo + クリック / Tabキー — 前後±1行が入力モードに',
};

const DetailTable: React.FC<Props> = ({ details, mode, onDetailChange }) => {
  /**
   * Tab③ 用: フォーカス中の行インデックス（0始まり）。
   * null = まだ何も選択されていない。
   * 編集範囲: focusedIndex-1, focusedIndex, focusedIndex+1
   */
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  /** TableContainer の ref（スクロール制御用のみ） */
  const containerRef = useRef<HTMLDivElement>(null);

  /** 各行の tr 要素への ref マップ（自動スクロール用） */
  const rowRefs = useRef<Map<number, HTMLTableRowElement>>(new Map());

  // ── フォーカス移動の共通処理 ────────────────────────────────────
  const moveFocus = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(nextIndex, details.length - 1));
      setFocusedIndex(clamped);
      requestAnimationFrame(() => {
        rowRefs.current.get(clamped)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      });
    },
    [details.length]
  );

  // ── 行クリック ────────────────────────────────────────────────
  const handleRowClick = useCallback(
    (clickedIndex: number) => {
      // クリック時はスクロール不要（既に見えている）
      setFocusedIndex(clickedIndex);
    },
    []
  );

  // ── Tabキー / フォーカス移動による行アクティブ化 ────────────────
  // tr の onFocus で「どの行の要素にフォーカスが来たか」を検知して
  // focusedIndex を更新する。これにより Tabキーで次の行に入ったとき
  // 自動的にその行が中心になり、±1 の範囲が入力モードに切り替わる。
  const handleRowFocus = useCallback(
    (rowIndex: number) => {
      setFocusedIndex(rowIndex);
    },
    []
  );

  // ── ナビゲーションボタン専用のキーハンドラ ────────────────────────
  // TableContainer 全体にはキーハンドラを付けない（入力干渉防止）。
  // ボタン群を囲む div にのみ ↑↓ キーを設定する。
  const handleNavKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (mode !== 'click-edit') return;
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        moveFocus((focusedIndex ?? 1) - 1);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        moveFocus((focusedIndex ?? -1) + 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        moveFocus(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        moveFocus(details.length - 1);
      }
    },
    [mode, focusedIndex, details.length, moveFocus]
  );

  // ── EditRole 計算 ─────────────────────────────────────────────
  const getEditRole = useCallback(
    (rowIndex: number): EditRole => {
      if (focusedIndex === null) return 'none';
      if (rowIndex === focusedIndex)     return 'focus';
      if (rowIndex === focusedIndex - 1) return 'prev';
      if (rowIndex === focusedIndex + 1) return 'next';
      return 'none';
    },
    [focusedIndex]
  );

  const color = modeColor[mode];

  const editingCount =
    mode === 'click-edit' && focusedIndex !== null
      ? [focusedIndex - 1, focusedIndex, focusedIndex + 1].filter(
          i => i >= 0 && i < details.length
        ).length
      : 0;

  const isClickEdit = mode === 'click-edit';
  const canMoveUp   = isClickEdit && focusedIndex !== null && focusedIndex > 0;
  const canMoveDown = isClickEdit && focusedIndex !== null && focusedIndex < details.length - 1;

  return (
    <Paper elevation={2} sx={{ mb: 2 }}>
      {/* ── テーブルヘッダー ── */}
      <Box sx={{
        p: 1.5, pb: 0.5,
        display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap',
      }}>
        <Typography variant="h6" sx={{ fontSize: 13, color, fontWeight: 'bold' }}>
          📦 受注明細（{details.length} 件）
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary', flex: 1 }}>
          {modeLabel[mode]}
        </Typography>

        {/* Tab③ 専用: 状態表示 + ナビゲーションボタン */}
        {isClickEdit && (
          // onKeyDown はこの div 内のボタンにフォーカスがある時だけ有効
          // → テーブルの入力フィールドには干渉しない
          <Stack
            direction="row"
            sx={{ alignItems: 'center' }}
            spacing={0.5}
            onKeyDown={handleNavKeyDown}
          >
            {focusedIndex !== null ? (
              <Chip
                label={`行 ${focusedIndex + 1} ± 1 = ${editingCount}行 入力中`}
                size="small"
                sx={{ backgroundColor: '#1565c0', color: '#fff', fontSize: 11 }}
              />
            ) : (
              <Chip
                label="行クリック or ↑↓ボタンで編集開始"
                size="small"
                variant="outlined"
                sx={{ fontSize: 11, color: '#1565c0', borderColor: '#1565c0' }}
              />
            )}

            {/* 先頭へ */}
            <Tooltip title="先頭行へ">
              <span>
                <IconButton
                  size="small"
                  onClick={() => moveFocus(0)}
                  disabled={!isClickEdit || details.length === 0}
                  sx={{ p: 0.3 }}
                >
                  <FirstPageIcon sx={{ fontSize: 18, transform: 'rotate(90deg)' }} />
                </IconButton>
              </span>
            </Tooltip>

            {/* 前の行へ */}
            <Tooltip title="前の行へ">
              <span>
                <IconButton
                  size="small"
                  onClick={() => moveFocus((focusedIndex ?? 1) - 1)}
                  disabled={!canMoveUp}
                  sx={{ p: 0.3 }}
                >
                  <KeyboardArrowUpIcon sx={{ fontSize: 20 }} />
                </IconButton>
              </span>
            </Tooltip>

            {/* 次の行へ */}
            <Tooltip title="次の行へ">
              <span>
                <IconButton
                  size="small"
                  onClick={() => moveFocus((focusedIndex ?? -1) + 1)}
                  disabled={!canMoveDown}
                  sx={{ p: 0.3 }}
                >
                  <KeyboardArrowDownIcon sx={{ fontSize: 20 }} />
                </IconButton>
              </span>
            </Tooltip>

            {/* 末尾へ */}
            <Tooltip title="末尾行へ">
              <span>
                <IconButton
                  size="small"
                  onClick={() => moveFocus(details.length - 1)}
                  disabled={!isClickEdit || details.length === 0}
                  sx={{ p: 0.3 }}
                >
                  <LastPageIcon sx={{ fontSize: 18, transform: 'rotate(90deg)' }} />
                </IconButton>
              </span>
            </Tooltip>
          </Stack>
        )}
      </Box>

      {/* ── テーブル本体 ── */}
      {/* tabIndex と onKeyDown を外した → 入力フィールドへの干渉なし */}
      <TableContainer
        ref={containerRef}
        sx={{ maxHeight: 420 }}
      >
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              {COLUMNS.map(col => (
                <TableCell
                  key={col.label}
                  sx={{
                    backgroundColor: `${color}22`,
                    fontWeight: 'bold',
                    fontSize: 10,
                    width: col.width,
                    whiteSpace: 'nowrap',
                    borderBottom: `2px solid ${color}`,
                  }}
                >
                  {col.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {details.map((detail, index) => {
              if (mode === 'no-memo') {
                return (
                  <DetailRowWithoutMemo
                    key={detail.detailId}
                    detail={detail}
                    onChange={onDetailChange}
                  />
                );
              }
              if (mode === 'with-memo') {
                return (
                  <DetailRowWithMemo
                    key={detail.detailId}
                    detail={detail}
                    onChange={onDetailChange}
                  />
                );
              }
              // click-edit
              return (
                <DetailRowClickEdit
                  key={detail.detailId}
                  detail={detail}
                  editRole={getEditRole(index)}
                  rowIndex={index}
                  onRowClick={handleRowClick}
                  onRowFocus={handleRowFocus}
                  onChange={onDetailChange}
                  rowRef={(el) => {
                    if (el) rowRefs.current.set(index, el);
                    else rowRefs.current.delete(index);
                  }}
                />
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default DetailTable;
