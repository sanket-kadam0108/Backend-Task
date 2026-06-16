import { Request, Response } from "express";
import { registerForCourse } from "../services/registrationService";
import {
  validateRegistrationInput,
  validateRegistrationFormat,
  validateCourseIdFormat,
  isRegisterBody
} from "../util/validatorUtil";
import { buildSuccessResponse, buildErrorResponse } from "../util/responseBuilderUtil";
import { ErrorMessages } from "../shared/errorConstant";

export const registerController = async (req: Request, res: Response): Promise<void> => {
  try {
    const body = req.body;
    const courseId = req.params.course_id;
    
    // Check for missing request parameters or body fields
    const missingFields = validateRegistrationInput(body, courseId);
    if (missingFields.length > 0) {
      const response = buildErrorResponse(
        400,
        ErrorMessages.INPUT_DATA_ERROR,
        `${missingFields.join(" and ")} missing`
      );
      res.status(400).json(response);
      return;
    }

    // Validate course_id format before making DB call
    const courseIdFormatError = validateCourseIdFormat(courseId);
    if (courseIdFormatError) {
      const response = buildErrorResponse(400, ErrorMessages.INVALID_PARAM_FORMAT, courseIdFormatError);
      res.status(400).json(response);
      return;
    }

    // Type guard validation to guarantee type safety without type assertions
    if (!isRegisterBody(body)) {
      const response = buildErrorResponse(
        400,
        ErrorMessages.INPUT_DATA_ERROR,
        "Invalid data types in request body"
      );
      res.status(400).json(response);
      return;
    }

    // Validate request payload naming format rules
    const formatError = validateRegistrationFormat(body);
    if (formatError) {
      const response = buildErrorResponse(400, ErrorMessages.INPUT_DATA_ERROR, formatError);
      res.status(400).json(response);
      return;
    }

    // Perform registration
    const result = await registerForCourse(courseId, body);
    const response = buildSuccessResponse(
      200,
      `successfully registered for ${courseId}`,
      result
    );
    res.status(200).json(response);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Internal server error";

    // Handle course capacity limit reached
    if (errorMessage === ErrorMessages.COURSE_FULL_ERROR) {
      const response = buildErrorResponse(
        400,
        ErrorMessages.COURSE_FULL_ERROR,
        ErrorMessages.CANNOT_REGISTER_FULL
      );
      res.status(400).json(response);
      return;
    }

    // Handle candidate duplicate registration attempt
    if (errorMessage === ErrorMessages.DUPLICATE_REGISTRATION) {
      const response = buildErrorResponse(
        400,
        ErrorMessages.DUPLICATE_REGISTRATION,
        ErrorMessages.DUPLICATE_REGISTRATION_MSG
      );
      res.status(400).json(response);
      return;
    }

    // Handle course not found
    if (errorMessage === ErrorMessages.COURSE_NOT_FOUND) {
      const response = buildErrorResponse(
        404,
        ErrorMessages.COURSE_NOT_FOUND,
        ErrorMessages.COURSE_OFFERING_NOT_FOUND
      );
      res.status(404).json(response);
      return;
    }

    // Log unexpected system level errors for diagnostics
    console.error("Unexpected error in registerController:", error);

    // Return standardized internal server error
    const response = buildErrorResponse(500, "INTERNAL_ERROR", errorMessage);
    res.status(500).json(response);
  }
};
