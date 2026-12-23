import z, { ZodError } from "zod";

const validate = (schema) => (req, res, next) => {
  if (!req.body) {
    return res.status(400).json({ message: "Invalid input data." });
  }
  try {
    req.body = schema.parse(req.body); 
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json(z.flattenError(error));
    }
    return res.status(400).json({ message: error.message });
  }
};

export default validate;
