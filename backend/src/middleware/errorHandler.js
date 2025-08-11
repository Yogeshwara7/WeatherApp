export function errorHandler(err, req, res, next) {
  const status = err.status || 400;
  const message = err.message || "Unexpected error";
  if (process.env.NODE_ENV !== "production") {
    console.error(err);
  }
  res.status(status).json({ error: message });
}
