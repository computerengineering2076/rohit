package com.example.demo.controller;

import java.util.HashSet;
import java.util.Set;
public class Course {
    private String courseCode;
    private String courseName;
    private int creditHours;
    private Set<Student> enrolledStudents; // Using Set to avoid duplicate enrollments

    public Course(String courseCode, String courseName, int creditHours) {
        this.courseCode = courseCode;
        this.courseName = courseName;
        this.creditHours = creditHours;
        this.enrolledStudents = new HashSet<>();
    }

    public String getCourseCode() {
        return courseCode;
    }

    public void setCourseCode(String courseCode) {
        this.courseCode = courseCode;
    }

    public String getCourseName() {
        return courseName;
    }

    public void setCourseName(String courseName) {
        this.courseName = courseName;
    }

    public int getCreditHours() {
        return creditHours;
    }

    public void setCreditHours(int creditHours) {
        this.creditHours = creditHours;
    }

    public void addStudent(Student student) {
        enrolledStudents.add(student);
    }

    public Set<Student> getEnrolledStudents() {
        return enrolledStudents;
    }
}
