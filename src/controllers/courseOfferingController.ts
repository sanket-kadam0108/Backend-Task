import { Request, Response } from "express";
import { addCourseOffering } from "../services/courseOfferingService";
import {
  validateCourseOfferingInput,
  validateCourseOfferingFormat,
  isAddCourseOfferingBody
} from "../util/validatorUtil";
import { buildSuccessResponse, buildErrorResponse } from "../util/responseBuilderUtil";
import { ErrorMessages } from "../shared/errorConstant";

export const addCourseOfferingController = async (req: Request, res: Response): Promise<void> => {
  try {
    const body = req.body;
    
    // Check if any required fields are missing/empty in the request payload
    const missingFields = validateCourseOfferingInput(body);
    if (missingFields.length > 0) {
      const response = buildErrorResponse(
        400,
        ErrorMessages.INPUT_DATA_ERROR,
        `${missingFields.join(", ")} cannot be empty`
      );
      res.status(400).json(response);
      return;
    }

    // Type guard validation to guarantee type safety without type assertions
    if (!isAddCourseOfferingBody(body)) {
      const response = buildErrorResponse(
        400,
        ErrorMessages.INPUT_DATA_ERROR,
        "Invalid data types in request body"
      );
      res.status(400).json(response);
      return;
    }

    // Validate date and format of course offering inputs
    const formatError = validateCourseOfferingFormat(body);
    if (formatError) {
      const response = buildErrorResponse(400, ErrorMessages.INPUT_DATA_ERROR, formatError);
      res.status(400).json(response);
      return;
    }

    // Add the course offering through service layer
    const result = await addCourseOffering(body);
    const response = buildSuccessResponse(200, "course added successfully", result);
    res.status(200).json(response);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Internal server error";

    // Handle known duplicate course offering business/conflict error
    if (errorMessage === ErrorMessages.DUPLICATE_COURSE) {
      const response = buildErrorResponse(
        409,
        ErrorMessages.DUPLICATE_COURSE,
        ErrorMessages.DUPLICATE_COURSE_MSG
      );
      res.status(409).json(response);
      return;
    }

    // Log unexpected system level errors for diagnostic visibility
    console.error("Unexpected error in addCourseOfferingController:", error);

    // Return standardized internal server error
    const response = buildErrorResponse(500, "INTERNAL_ERROR", errorMessage);
    res.status(500).json(response);
  }
};
