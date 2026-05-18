package com.skillswap.service;

import com.skillswap.dto.CreateRequestDTO;
import com.skillswap.dto.ExchangeRequestDTO;
import com.skillswap.entity.ExchangeRequest;
import com.skillswap.entity.Skill;
import com.skillswap.entity.User;
import com.skillswap.repository.ExchangeRequestRepository;
import com.skillswap.repository.SkillRepository;
import com.skillswap.repository.UserRepository;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ExchangeRequestService {

    private final ExchangeRequestRepository requestRepository;
    private final UserRepository userRepository;
    private final SkillRepository skillRepository;

    public ExchangeRequestService(ExchangeRequestRepository requestRepository, UserRepository userRepository, SkillRepository skillRepository) {
        this.requestRepository = requestRepository;
        this.userRepository = userRepository;
        this.skillRepository = skillRepository;
    }

    public ExchangeRequestDTO sendRequest(CreateRequestDTO requestDTO) {
        User sender = getCurrentUser();
        User receiver = userRepository.findById(requestDTO.getReceiverId())
                .orElseThrow(() -> new RuntimeException("Receiver not found"));
        Skill skill = skillRepository.findById(requestDTO.getSkillId())
                .orElseThrow(() -> new RuntimeException("Skill not found"));

        ExchangeRequest request = new ExchangeRequest();
        request.setSender(sender);
        request.setReceiver(receiver);
        request.setSkill(skill);
        request.setStatus("PENDING");

        ExchangeRequest savedRequest = requestRepository.save(request);
        return mapToDTO(savedRequest);
    }

    public List<ExchangeRequestDTO> getSentRequests() {
        User user = getCurrentUser();
        return requestRepository.findBySenderId(user.getId()).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public List<ExchangeRequestDTO> getReceivedRequests() {
        User user = getCurrentUser();
        return requestRepository.findByReceiverId(user.getId()).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public ExchangeRequestDTO updateRequestStatus(Long requestId, String status) {
        ExchangeRequest request = requestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));
        request.setStatus(status);
        ExchangeRequest updatedRequest = requestRepository.save(request);
        return mapToDTO(updatedRequest);
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    private ExchangeRequestDTO mapToDTO(ExchangeRequest request) {
        ExchangeRequestDTO dto = new ExchangeRequestDTO();
        dto.setId(request.getId());
        dto.setSenderId(request.getSender().getId());
        dto.setSenderName(request.getSender().getName());
        dto.setReceiverId(request.getReceiver().getId());
        dto.setReceiverName(request.getReceiver().getName());
        dto.setSkillId(request.getSkill().getId());
        dto.setSkillName(request.getSkill().getSkillName());
        dto.setStatus(request.getStatus());
        dto.setCreatedAt(request.getCreatedAt());
        return dto;
    }
}
