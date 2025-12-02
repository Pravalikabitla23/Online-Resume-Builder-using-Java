package com.resumebuilder.repository;

import com.resumebuilder.model.Resume;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ResumeRepository extends MongoRepository<Resume, String> {
    java.util.List<Resume> findByUserId(String userId);
}
