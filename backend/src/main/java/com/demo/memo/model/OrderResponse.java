package com.demo.memo.model;

import java.util.List;

public class OrderResponse {
    private OrderHeader header;
    private List<OrderDetail> details;

    public OrderResponse(OrderHeader header, List<OrderDetail> details) {
        this.header = header;
        this.details = details;
    }

    public OrderHeader getHeader() { return header; }
    public void setHeader(OrderHeader header) { this.header = header; }
    public List<OrderDetail> getDetails() { return details; }
    public void setDetails(List<OrderDetail> details) { this.details = details; }
}
