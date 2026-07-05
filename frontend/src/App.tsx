/**
 * App.tsx — useMemo 動作検証 3タブ比較
 *
 * Tab 1: useMemo なし      — 全行常時 20 入力コンポーネント
 * Tab 2: useMemo あり      — 全行常時 20 入力コンポーネント
 * Tab 3: useMemo + クリック — 通常ラベル / 行クリックで 20 入力に切替
 */
import React, { useState, useCallback, useEffect, useRef } from 'react';
import {
  Alert, Box, Button, Chip, CircularProgress, Container,
  Stack, Tab, Tabs, Tooltip, Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';
import TimerIcon from '@mui/icons-material/Timer';
import { OrderDetail, OrderHeader } from './types/order';
import { fetchOrder, generateDummyDetails, generateDummyHeader } from './api/orderApi';
import HeaderTable from './components/HeaderTable';
import DetailTable, { DetailMode } from './components/DetailTable';
import SummaryPanel from './components/SummaryPanel';

// ── 新規明細のテンプレート ──────────────────────────────────────
const createNewDetail = (id: number, headerId: number): OrderDetail => ({
  detailId: id,
  headerId,
  unitPrice: 1000,
  quantity: 1,
  productCode: `PRD-NEW-${id}`,
  productName: `追加商品 ${id}`,
  lotNo: `LOT-NEW-${id}`,
  serialNo: `SER-NEW-${id}`,
  detailRemarks: '',
  shipDate: '2026-08-01',
  expiryDate: '2027-08-01',
  warehouseCode: 'WH-01',
  taxType: '10',
  unit: '個',
  colorCode: 'WHITE',
  sizeCode: 'M',
  origin: 'DOM',
  itemStatus: 'ACTIVE',
  optionFlag: false,
  warrantyFlag: false,
});

// ── タブ設定 ─────────────────────────────────────────────────────
interface TabConfig {
  label: string;
  mode: DetailMode;
  color: string;
  description: string;
}

const TABS: TabConfig[] = [
  {
    label: '① useMemo なし',
    mode: 'no-memo',
    color: '#e65100',
    description: '全行に常時 20 個の入力コンポーネントが存在。状態変化のたびに全 50 行が再レンダリングされる。',
  },
  {
    label: '② useMemo あり',
    mode: 'with-memo',
    color: '#2e7d32',
    description: 'React.memo + useMemo 適用。全行に常時 20 個の入力コンポーネントが存在するが、変更された行だけ再レンダリングされる。',
  },
  {
    label: '③ useMemo + クリック編集',
    mode: 'click-edit',
    color: '#1565c0',
    description: '通常時はラベル表示（コンポーネント数が最小）。行クリックで 20 個の入力コンポーネントに切替。React.memo により未クリック行への影響なし。',
  },
];

// ================================================================
//  メイン App
// ================================================================
function App() {
  const [activeTab, setActiveTab] = useState(0);
  const [header, setHeader] = useState<OrderHeader | null>(null);
  const [details, setDetails] = useState<OrderDetail[]>([]);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(false);
  const [lastOpMs, setLastOpMs] = useState<number | null>(null);
  const [lastOpLabel, setLastOpLabel] = useState('');
  const appRenderCount = useRef(0);
  appRenderCount.current += 1;

  // ── データ読み込み ─────────────────────────────────────────────
  const loadOrder = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchOrder(1);
      setHeader(data.header);
      setDetails(data.details);
      setApiError(false);
    } catch {
      setApiError(true);
      setHeader(generateDummyHeader());
      setDetails(generateDummyDetails(50, 1));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadOrder(); }, [loadOrder]);

  // ── 明細変更（単一行）───────────────────────────────────────
  const handleDetailChange = useCallback((updated: OrderDetail) => {
    const start = performance.now();
    setDetails(prev => prev.map(d => d.detailId === updated.detailId ? updated : d));
    const elapsed = performance.now() - start;
    setLastOpMs(Math.round(elapsed * 100) / 100);
    setLastOpLabel(`行#${updated.detailId} 変更`);
  }, []);

  // ── 明細追加 ──────────────────────────────────────────────────
  const handleAddDetail = useCallback(() => {
    const start = performance.now();
    setDetails(prev => {
      const newId = prev.length > 0 ? Math.max(...prev.map(d => d.detailId)) + 1 : 1;
      return [...prev, createNewDetail(newId, header?.headerId ?? 1)];
    });
    setLastOpMs(Math.round((performance.now() - start) * 100) / 100);
    setLastOpLabel('明細 +1');
  }, [header]);

  // ── 10件追加 ─────────────────────────────────────────────────
  const handleAddTen = useCallback(() => {
    const start = performance.now();
    setDetails(prev => {
      let nextId = prev.length > 0 ? Math.max(...prev.map(d => d.detailId)) + 1 : 1;
      const newRows = Array.from({ length: 10 }, () =>
        createNewDetail(nextId++, header?.headerId ?? 1));
      return [...prev, ...newRows];
    });
    setLastOpMs(Math.round((performance.now() - start) * 100) / 100);
    setLastOpLabel('明細 +10');
  }, [header]);

  const tab = TABS[activeTab];

  return (
    <Container maxWidth={false} sx={{ py: 1, minWidth: 0 }}>

      {/* ===== タイトルバー ===== */}
      <Box sx={{
        display: 'flex', alignItems: 'center', gap: 1.5,
        flexWrap: 'wrap', mb: 1, pb: 1,
        borderBottom: '1px solid #e0e0e0',
      }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mr: 1 }}>
          🔬 useMemo 動作検証
        </Typography>

        <Chip
          label={`App再render: ${appRenderCount.current}`}
          size="small" variant="outlined"
        />

        {lastOpMs !== null && (
          <Chip
            icon={<TimerIcon sx={{ fontSize: 14 }} />}
            label={`${lastOpLabel} → setState: ${lastOpMs}ms`}
            color={lastOpMs > 10 ? 'warning' : 'success'}
            size="small"
          />
        )}

        <Box sx={{ ml: 'auto' }}>
          <Stack direction="row" spacing={1}>
            <Tooltip title="明細を1件追加">
              <Button variant="outlined" size="small" startIcon={<AddIcon />}
                onClick={handleAddDetail}>+1</Button>
            </Tooltip>
            <Tooltip title="明細を10件追加">
              <Button variant="outlined" size="small" color="warning"
                startIcon={<AddIcon />} onClick={handleAddTen}>+10</Button>
            </Tooltip>
            <Button variant="contained" size="small" startIcon={<RefreshIcon />}
              onClick={loadOrder} disabled={loading}>
              リロード
            </Button>
          </Stack>
        </Box>
      </Box>

      {/* ===== タブ ===== */}
      <Tabs
        value={activeTab}
        onChange={(_, v) => setActiveTab(v)}
        sx={{ mb: 1, minHeight: 36 }}
        slotProps={{ indicator: { style: { backgroundColor: tab.color, height: 3 } } }}
      >
        {TABS.map((t, i) => (
          <Tab
            key={t.mode}
            label={t.label}
            id={`tab-${i}`}
            sx={{
              fontWeight: activeTab === i ? 'bold' : 'normal',
              color: activeTab === i ? `${t.color} !important` : undefined,
              minHeight: 36,
              fontSize: 13,
            }}
          />
        ))}
      </Tabs>

      {/* ===== タブ説明 ===== */}
      <Alert
        severity={activeTab === 0 ? 'warning' : 'success'}
        sx={{ mb: 1.5, py: 0.5, fontSize: 12,
              borderLeft: `4px solid ${tab.color}` }}
      >
        <strong>{tab.label}：</strong>{tab.description}
      </Alert>

      {apiError && (
        <Alert severity="info" sx={{ mb: 1, py: 0.5, fontSize: 12 }}>
          Spring Boot 未接続 — ローカルダミーデータ（50件）を使用中
        </Alert>
      )}

      {/* ===== コンテンツ ===== */}
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          {/* 上段: ヘッダー */}
          {header && <HeaderTable header={header} />}

          {/* 中段: 明細テーブル（タブで切替） */}
          {details.length > 0 && (
            <DetailTable
              details={details}
              mode={tab.mode}
              onDetailChange={handleDetailChange}
              onAddDetail={handleAddDetail}
            />
          )}

          {/* 下段: 合計 */}
          {details.length > 0 && (
            <SummaryPanel details={details} mode={tab.mode} />
          )}
        </>
      )}
    </Container>
  );
}

export default App;
