import { Request, Response } from "express";
import { cancelRegistration } from "../services/cancellationService";
import { buildSuccessResponse, buildErrorResponse } from "../util/responseBuilderUtil";
import { ErrorMessages } from "../shared/errorConstant";
import { CancellationRequestStatus } from "../shared/statusConstant";
import { validateRegistrationIdFormat } from "../util/validatorUtil";

export const cancelRegistrationController = async (req: Request, res: Response): Promise<void> => {
  try {
    const registrationId = req.params.registration_id;

    if (!registrationId) {
      const response = buildErrorResponse(
        400,
        ErrorMessages.INPUT_DATA_ERROR,
        "registration_id is required"
      );
      res.status(400).json(response);
      return;
    }

    // Validate registration_id format before making DB call
    const regIdFormatError = validateRegistrationIdFormat(registrationId);
    if (regIdFormatError) {
      const response = buildErrorResponse(400, ErrorMessages.INVALID_PARAM_FORMAT, regIdFormatError);
      res.status(400).json(response);
      return;
    }

    const result = await cancelRegistration(registrationId);

    const message = result.status === CancellationRequestStatus.ACCEPTED
      ? "Cancel registration successful"
      : "Cancel registration unsuccessful";

    const response = buildSuccessResponse(200, message, result);
    res.status(200).json(response);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Internal server error";

    // Handle case where registration is already cancelled
    if (errorMessage === ErrorMessages.ALREADY_CANCELLED) {
      const response = buildErrorResponse(
        400,
        ErrorMessages.ALREADY_CANCELLED,
        ErrorMessages.REGISTRATION_ALREADY_CANCELLED_MSG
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

    // Handle registration not found
    if (errorMessage === ErrorMessages.REGISTRATION_NOT_FOUND) {
      const response = buildErrorResponse(
        404,
        ErrorMessages.REGISTRATION_NOT_FOUND,
        ErrorMessages.REGISTRATION_NOT_FOUND_MSG
      );
      res.status(404).json(response);
      return;
    }

    // Log unexpected system level errors for diagnostics
    console.error("Unexpected error in cancelRegistrationController:", error);

    // Return standardized internal server error
    const response = buildErrorResponse(500, "INTERNAL_ERROR", errorMessage);
    res.status(500).json(response);
  }
};
