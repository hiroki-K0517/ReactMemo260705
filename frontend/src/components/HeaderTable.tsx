import React from 'react';
import {
  Paper, Table, TableBody, TableCell, TableContainer,
  TableRow, Typography, Chip
} from '@mui/material';
import { OrderHeader } from '../types/order';

interface Props {
  header: OrderHeader;
}

const HeaderTable: React.FC<Props> = ({ header }) => {
  return (
    <Paper elevation={2} sx={{ p: 2, mb: 2 }}>
      <Typography variant="h6" gutterBottom>
        📋 受注ヘッダー
      </Typography>
      <TableContainer>
        <Table size="small">
          <TableBody>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', width: 120 }}>受注番号</TableCell>
              <TableCell>{header.orderNo}</TableCell>
              <TableCell sx={{ fontWeight: 'bold', width: 120 }}>顧客コード</TableCell>
              <TableCell>{header.customerCode}</TableCell>
              <TableCell sx={{ fontWeight: 'bold', width: 120 }}>顧客名</TableCell>
              <TableCell>{header.customerName}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>受注日</TableCell>
              <TableCell>{header.orderDate}</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>納期</TableCell>
              <TableCell>{header.deliveryDate}</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>担当者</TableCell>
              <TableCell>{header.salesPerson}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>部門</TableCell>
              <TableCell>{header.department}</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>ステータス</TableCell>
              <TableCell>
                <Chip label={header.status} color="primary" size="small" />
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>備考</TableCell>
              <TableCell>{header.remarks}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default HeaderTable;
