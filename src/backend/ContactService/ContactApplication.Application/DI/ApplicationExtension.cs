using ContactApplication.Application.Interfaces.Services;
using ContactApplication.Application.MappingProfiles;
using ContactApplication.Application.Services;
using Microsoft.Extensions.DependencyInjection;

namespace ContactApplication.Application.DI
{
    public static class ApplicationExtension
    {
        public static void AddApplication(this IServiceCollection services)
        {
            services.AddAutoMapper(assembly => assembly.AddMaps(typeof(ContactProfile).Assembly));

            services.AddScoped<IContactService, ContactService>();
        }
        public static IServiceCollection AddAutomapperProfiles(this IServiceCollection services)
        {
            services.AddAutoMapper(assembly => assembly.AddMaps(typeof(ContactProfile).Assembly));

            return services;
        }
    }
}