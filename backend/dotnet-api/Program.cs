
var builder = WebApplication.CreateBuilder(args);

var app = builder.Build();

app.MapGet("/api/health", () =>
{
    return Results.Ok(new
    {
        status = "Healthy",
        service = "dotnet-api",
        message = "Dotnet API is running successfully !!!!!"
    });
});

app.Run();

public partial class Program { }// Native hook multi-app build test
// Progress bar test
// Failure test
int testValue = "this should fail";