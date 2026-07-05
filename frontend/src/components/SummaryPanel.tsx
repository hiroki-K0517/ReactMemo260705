import React, { useMemo, useRef } from 'react';
import { Box, Paper, Typography } from '@mui/material';
import { OrderDetail } from '../types/order';
import { DetailMode } from './DetailTable';

interface Props {
  details: OrderDetail[];
  mode: DetailMode;
}

const modeColor: Record<DetailMode, string> = {
  'no-memo':    '#e65100',
  'with-memo':  '#2e7d32',
  'click-edit': '#1565c0',
};

const SummaryPanel: React.FC<Props> = ({ details, mode }) => {
  const renderCount = useRef(0);
  renderCount.current += 1;

  const useMemoEnabled = mode !== 'no-memo';

  // ✅ useMemo あり: details 配列の中身が変わったときだけ再計算
  const totalWithMemo = useMemo(() => {
    console.log(`[SummaryPanel:${mode}] useMemo 合計再計算`);
    return details.reduce((sum, d) => sum + d.unitPrice * d.quantity, 0);
  }, [details, mode]);

  // ❌ useMemo なし: 毎レンダリングで計算
  const totalWithoutMemo = details.reduce((sum, d) => sum + d.unitPrice * d.quantity, 0);

  const total = useMemoEnabled ? totalWithMemo : totalWithoutMemo;
  const color = modeColor[mode];

  return (
    <Paper
      elevation={3}
      sx={{
        p: 2,
        mt: 1,
        borderLeft: `6px solid ${color}`,
        backgroundColor: `${color}11`,
      }}
    >
      <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold' }}>
        📊 金額(A) 合計
        <Typography component="span" variant="caption" sx={{ ml: 2, color: '#888' }}>
          （このパネルの再レンダリング回数: {renderCount.current}）
        </Typography>
      </Typography>
      <Box sx={{ display: 'flex', gap: 4, alignItems: 'center' }}>
        <Box>
          <Typography variant="body2" color="text.secondary">
            合計金額(A) = Σ（単価 × 数量）
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 'bold', color }}>
            ¥{total.toLocaleString()}
          </Typography>
        </Box>
        <Box sx={{ borderLeft: '1px solid #ccc', pl: 3 }}>
          <Typography variant="body2" color="text.secondary">明細件数</Typography>
          <Typography variant="h6">{details.length} 件</Typography>
        </Box>
        <Box sx={{ borderLeft: '1px solid #ccc', pl: 3 }}>
          <Typography variant="body2" color="text.secondary">計算方式</Typography>
          <Typography variant="body2" sx={{ fontWeight: 'bold', color }}>
            {useMemoEnabled ? '✅ useMemo あり' : '❌ useMemo なし'}
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
};

export default SummaryPanel;
