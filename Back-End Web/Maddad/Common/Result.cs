namespace Maddad.Common
{
    public class Result<T>
    {

       
            
            public bool IsSuccess { get; }
            public string? ErrorMessage { get; }
            public int StatusCode { get; }
            public T? Value { get; }

            private Result(bool isSuccess, T? value, string? errorMessage, int statusCode)
            {
                IsSuccess = isSuccess;
                Value = value;
                ErrorMessage = errorMessage;
                StatusCode = statusCode;
            }

            public static Result<T> Success(T value) => new(true, value, null, 200);

            public static Result<T> Failure(string error, int statusCode = 400) => new(false, default, error, statusCode);
        }

   
}
