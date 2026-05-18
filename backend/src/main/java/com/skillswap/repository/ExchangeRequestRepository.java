package com.skillswap.repository;

import com.skillswap.entity.ExchangeRequest;
import com.skillswap.entity.RequestStatus;
import com.skillswap.entity.Skill;
import com.skillswap.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ExchangeRequestRepository extends JpaRepository<ExchangeRequest, Long> {
    List<ExchangeRequest> findBySenderId(Long senderId);
    List<ExchangeRequest> findByReceiverId(Long receiverId);
    boolean existsBySenderAndReceiverAndSkillAndStatus(User sender, User receiver, Skill skill, RequestStatus status);
}
