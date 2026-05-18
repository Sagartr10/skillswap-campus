package com.skillswap.service;

import com.skillswap.dto.SkillDTO;
import com.skillswap.entity.Skill;
import com.skillswap.entity.User;
import com.skillswap.repository.SkillRepository;
import com.skillswap.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class SkillService {

    private final SkillRepository skillRepository;
    private final UserRepository userRepository;

    public SkillService(SkillRepository skillRepository, UserRepository userRepository) {
        this.skillRepository = skillRepository;
        this.userRepository = userRepository;
    }

    public List<SkillDTO> getAllSkills() {
        return skillRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public List<SkillDTO> getUserSkills(Long userId) {
        return skillRepository.findByUserId(userId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public SkillDTO addSkill(SkillDTO skillDTO) {
        User user = userRepository.findById(skillDTO.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Skill skill = new Skill();
        skill.setSkillName(skillDTO.getSkillName());
        skill.setDescription(skillDTO.getDescription());
        skill.setUser(user);
        
        Skill savedSkill = skillRepository.save(skill);
        return mapToDTO(savedSkill);
    }

    public SkillDTO updateSkill(Long id, SkillDTO skillDTO) {
        Skill skill = skillRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Skill not found"));
        skill.setSkillName(skillDTO.getSkillName());
        skill.setDescription(skillDTO.getDescription());
        Skill updatedSkill = skillRepository.save(skill);
        return mapToDTO(updatedSkill);
    }

    public void deleteSkill(Long id) {
        skillRepository.deleteById(id);
    }

    private SkillDTO mapToDTO(Skill skill) {
        SkillDTO dto = new SkillDTO();
        dto.setId(skill.getId());
        dto.setSkillName(skill.getSkillName());
        dto.setDescription(skill.getDescription());
        dto.setUserId(skill.getUser().getId());
        dto.setUserName(skill.getUser().getName());
        return dto;
    }
}
