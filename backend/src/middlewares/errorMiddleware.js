const errorMiddleware = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const errorMessage = err.message || "Internal Server Error";
  console.log(err);
  return res.status(statusCode).send({
    success: false,
    message: errorMessage,
  });
};

export default errorMiddleware;
