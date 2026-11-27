package com.bms.service;

import java.util.List;

import com.bms.entity.Employee;
import com.bms.exception.IdNotFoundException;
import com.bms.exception.InvalidAgeException;

public interface EmployeeService {
	
	Employee addEmployee(Employee employee) throws InvalidAgeException;
	List<Employee> getAllEmployee();
	Employee getEmployeeById(int id) throws IdNotFoundException;
	String deleteEmployeeById(int id) throws IdNotFoundException;
	Employee updateEmployeeById(int id, Employee employee) throws IdNotFoundException;
}
