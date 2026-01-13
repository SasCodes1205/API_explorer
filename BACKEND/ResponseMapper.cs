public static class ResponseMapper
{
    public static object Success(string message, object? data = null)
    {
        return new
        {
            status = "success",
            message,
            data,
            error = (object?)null
        };
    }

    public static object Error(string message, string code, string? details = null)
    {
        return new
        {
            status = "error",
            message,
            data = (object?)null,
            error = new
            {
                code,
                details
            }
        };
    }
}
