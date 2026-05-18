package com.skillswap.controller;

import com.skillswap.dto.CreateRequestDTO;
import com.skillswap.dto.ExchangeRequestDTO;
import com.skillswap.service.ExchangeRequestService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
public class ExchangeRequestController {

    private final ExchangeRequestService requestService;

    public ExchangeRequestController(ExchangeRequestService requestService) {
        this.requestService = requestService;
    }

    @PostMapping("/send")
    public ResponseEntity<ExchangeRequestDTO> sendRequest(@RequestBody CreateRequestDTO requestDTO) {
        return ResponseEntity.ok(requestService.sendRequest(requestDTO));
    }

    @GetMapping("/sent")
    public ResponseEntity<List<ExchangeRequestDTO>> getSentRequests() {
        return ResponseEntity.ok(requestService.getSentRequests());
    }

    @GetMapping("/received")
    public ResponseEntity<List<ExchangeRequestDTO>> getReceivedRequests() {
        return ResponseEntity.ok(requestService.getReceivedRequests());
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<ExchangeRequestDTO> updateStatus(
            @PathVariable Long id,
            @RequestParam String status
    ) {
        return ResponseEntity.ok(requestService.updateRequestStatus(id, status));
    }
}
