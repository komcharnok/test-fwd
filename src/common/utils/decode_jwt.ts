import { jwtDecode } from "jwt-decode";

export const DecodeJWT = (token: string) => {
  const decoded = jwtDecode(token as string);
  const validate =
    decoded.iss === "https://access.line.me" &&
    decoded.aud === (process.env.client_id as string);
  return validate;
};
