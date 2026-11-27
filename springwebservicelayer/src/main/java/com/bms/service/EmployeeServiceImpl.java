package com.bms.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bms.entity.Employee;
import com.bms.exception.IdNotFoundException;
import com.bms.exception.InvalidAgeException;
import com.bms.repository.EmployeeRepository;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Override
    public Employee addEmployee(Employee employee) throws InvalidAgeException {
    	if (employee.getAge()<22)
    		throw new InvalidAgeException("Age is lower than the minimum of 22.");
        return employeeRepository.save(employee);
    }

    @Override
    public List<Employee> getAllEmployee() {
        return employeeRepository.findAll();
    }

    @Override
    public Employee getEmployeeById(int id) throws IdNotFoundException {
        return employeeRepository.findById(id).orElse(null);
    }

    @Override
    public String deleteEmployeeById(int id) throws IdNotFoundException {
        if (employeeRepository.existsById(id)) {
            employeeRepository.deleteById(id);
            return "Employee deleted successfully";
        }
        return "Employee not found with id: " + id;
    }

    @Override
    public Employee updateEmployeeById(int id, Employee employee) throws IdNotFoundException {
        Employee emp = employeeRepository.findById(id).orElseThrow(() -> new IdNotFoundException("No ID Found to update!"));
        emp.setName(employee.getName());
        emp.setDept(employee.getDept());
        emp.setSalary(employee.getSalary());
        emp.setAge(employee.getAge());
	
        return emp;
    }
}
