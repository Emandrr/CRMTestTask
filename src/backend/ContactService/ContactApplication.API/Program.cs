using ContactApplication.API.MappingProfiles;
using ContactApplication.API.ViewModels;
using ContactApplication.Application.DI;

using ContactApplication.Infrastructure.DI;
using ContactApplication.Infrastructure.Persistence;
using FluentValidation;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi;
using UserService.API.Middlewares;


var builder = WebApplication.CreateBuilder(args);
builder.Services.AddAutoMapper(assembly => assembly.AddMaps(typeof(ContactViewModelProfile).Assembly));
builder.Services.AddValidatorsFromAssemblyContaining<PaginationQueryViewModel>();
builder.Services.AddInfrastructure(builder.Configuration);
builder.Services.AddApplication();
builder.Services.AddControllers();

builder.Services.AddOpenApi();

builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo { Title = " API ", Version = "v1" });
});

builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
        policy.WithOrigins("http://localhost:4200")
            .AllowAnyHeader()
            .AllowAnyMethod());
});

var app = builder.Build();
app.UseMiddleware<GlobalExceptionHandlerMiddleware>();  
app.MapOpenApi();


app.UseHttpsRedirection();

app.UseCors("Frontend");

app.UseAuthorization();

app.UseSwagger();
app.UseSwaggerUI(s =>
{
    s.SwaggerEndpoint("/swagger/v1/swagger.json", "API");
    s.RoutePrefix = string.Empty;
});
using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    dbContext.Database.Migrate();
}
app.MapControllers();

app.Run();
