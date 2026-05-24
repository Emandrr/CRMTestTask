using ContactApplication.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace ContactApplication.Infrastructure.Persistence
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
        public DbSet<Contact> Patients => Set<Contact>();
    }
}
