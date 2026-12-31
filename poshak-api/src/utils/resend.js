import { Resend } from "resend";
import config from "../config/config.js";
import { fromJSONSchema } from "zod";

const resend = new Resend(config.resendApiKey);
const sendEmail = async ({
  from = "Poshak-Marketplace<System@dinesh-nepal.com.np>",
  to,
  subject,
  html,
}) => {
  const { data, error } = await resend.emails.send({
    from,
    to,
    subject,
    html,
  });

  if (error) throw new Error(error.message);
  return data;
};

export default sendEmail;
