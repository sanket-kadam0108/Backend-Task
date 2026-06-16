import { Registration } from "../types/registration";

export const sortByRegistrationId = (registrations: Registration[]): Registration[] => {
  return [...registrations].sort((a, b) =>
    a.registration_id.localeCompare(b.registration_id)
  );
};
