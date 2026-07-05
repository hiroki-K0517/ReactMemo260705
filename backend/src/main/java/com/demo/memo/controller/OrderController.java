package com.demo.memo.controller;

import com.demo.memo.model.OrderResponse;
import com.demo.memo.service.OrderService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    /**
     * GET /api/orders/{headerId}
     * ヘッダー＋明細50件のダミーデータを返す
     */
    @GetMapping("/{headerId}")
    public OrderResponse getOrder(@PathVariable Long headerId) {
        return orderService.getOrder(headerId);
    }
}
