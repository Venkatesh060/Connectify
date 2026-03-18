package com.connectify.repository;

import com.connectify.model.Post;
import com.connectify.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PostRepository extends JpaRepository<Post, String> {

    // All posts sorted newest first
    List<Post> findAllByOrderByCreatedAtDesc();

    // Posts by a specific user
    List<Post> findByUserOrderByCreatedAtDesc(User user);

    // Posts by users the current user follows (for personalised feed)
    @Query("SELECT p FROM Post p WHERE p.user IN :users ORDER BY p.createdAt DESC")
    List<Post> findByUserInOrderByCreatedAtDesc(List<User> users);
}
