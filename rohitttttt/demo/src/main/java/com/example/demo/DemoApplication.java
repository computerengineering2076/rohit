package com.example.demo;

import com.example.demo.controller.Course;
import com.example.demo.controller.DatabaseManager;
import com.example.demo.controller.Student;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class DemoApplication {

	public static void main(String[] args) {
		SpringApplication.run(DemoApplication.class, args);
		// Creating students
		Student student1 = new Student(1, "Alice", "alice@example.com");
		Student student2 = new Student(2, "Bob", "bob@example.com");

		// Creating courses
		Course course1 = new Course("CS101", "Java Programming", 3);
		Course course2 = new Course("CS102", "Database Systems", 4);

		// Enrolling students in courses
		student1.enrollCourse(course1);
		student1.enrollCourse(course2);
		student2.enrollCourse(course1);

		// Assigning grades
		student1.assignGrade(course1, 85.5);
		student1.assignGrade(course2, 90.0);
		student2.assignGrade(course1, 78.0);

		// Saving to database
		DatabaseManager.saveStudent(student1);
		DatabaseManager.saveStudent(student2);
		DatabaseManager.saveCourse(course1);
		DatabaseManager.saveCourse(course2);

		System.out.println("Data saved successfully!");
	}

}
