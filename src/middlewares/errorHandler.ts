import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

export class AppError extends Error {
  statusCode: number
  isOperational: boolean

  constructor(message: string, statusCode: number) {
    super(message)
    this.statusCode = statusCode
    this.isOperational = true
    Error.captureStackTrace(this, this.constructor)
  }
}

const handleZodError = (err: ZodError) => {
  const errors = err.issues.map((e) => ({
    field: e.path.join("."), 
    message: e.message,
  }))

  return {
    statusCode: 400,
    message: "Validation xetası",
    errors,
  }
}

const sendErrorDev = (err: any, res: Response) => {
  res.status(err.statusCode || 500).json({
    status: err.status || "error",
    message: err.message,
    stack: err.stack, 
    error: err,
  })
}

const sendErrorProd = (err: any, res: Response) => {
  if (err.isOperational) {
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    })
  } else {
    console.error("ERROR", err);
    res.status(500).json({
      status: "error",
      message: "Xəta baş verdi", 
    })
  }
}

export const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  err.statusCode = err.statusCode || 500
  err.status = err.status || "error"

  if (err instanceof ZodError) {
    const zodError = handleZodError(err);
    return res.status(zodError.statusCode).json({
      status: "fail",
      message: zodError.message,
      errors: zodError.errors,
    })
  }

  if (process.env.NODE_ENV === "development") {
    sendErrorDev(err, res)
  } else {
    sendErrorProd(err, res)
  }
}

export const notFoundHandler = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const err = new AppError(
    `${req.originalUrl} ünvanı tapılmadı`,
    404
  )
  next(err)
}

export const catchAsync = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    fn(req, res, next).catch(next);
  }
}