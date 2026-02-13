package com.example.demo.controller;

import java.util.*;
public class Student {
    private int id;
    private String name;
    private String email;
    private List<Course> enrolledCourses; // Using List to store multiple courses
    private Map<Course, Double> grades;   // Using Map to store course-wise grades

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Student(int id, String name, String email) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.enrolledCourses = new ArrayList<>();
        this.grades = new HashMap<>();
    }

    public void enrollCourse(Course course) {
        enrolledCourses.add(course);
    }

    public void assignGrade(Course course, double grade) {
        grades.put(course, grade);
    }

    public List<Course> getCourses() {
        return enrolledCourses;
    }

    public Map<Course, Double> getGrades() {
        return grades;
    }
}
