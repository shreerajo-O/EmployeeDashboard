package com.bms.exception;

import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandling {
	
	@ExceptionHandler(exception = IdNotFoundException.class)
	public String handleException(IdNotFoundException exception) {
		return exception.getMessage();
	}
	
	@ExceptionHandler(exception = InvalidAgeException.class)
	public String handleException(InvalidAgeException exception) {
		return exception.getMessage();
	}
}
