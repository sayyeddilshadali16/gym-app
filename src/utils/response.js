export function successResponse(data, message = "Success", statusCode = 200) {
  return {
    success: true,
    statusCode,
    message,
    data,
  }
}

export function errorResponse(message = "Error", statusCode = 500, errors = null) {
  return {
    success: false,
    statusCode,
    message,
    errors,
  }
}
