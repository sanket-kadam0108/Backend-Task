import { Request, Response } from "express";
import { allotCourse } from "../services/allotmentService";
import { buildSuccessResponse, buildErrorResponse } from "../util/responseBuilderUtil";
import { ErrorMessages } from "../shared/errorConstant";
import { validateCourseIdFormat } from "../util/validatorUtil";

export const allotCourseController = async (req: Request, res: Response): Promise<void> => {
  try {
    const courseId = req.params.course_id;

    if (!courseId) {
      const response = buildErrorResponse(
        400,
        ErrorMessages.INPUT_DATA_ERROR,
        "course_id is required"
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

    const result = await allotCourse(courseId);
    const response = buildSuccessResponse(
      200,
      "successfully allotted course to registered employees",
      result
    );
    res.status(200).json(response);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Internal server error";

    // Handle course offering not found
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
    console.error("Unexpected error in allotCourseController:", error);

    // Return standardized internal server error
    const response = buildErrorResponse(500, "INTERNAL_ERROR", errorMessage);
    res.status(500).json(response);
  }
};
