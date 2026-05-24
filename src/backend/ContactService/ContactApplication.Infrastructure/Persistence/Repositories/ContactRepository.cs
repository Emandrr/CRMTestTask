using ContactApplication.Application.Interfaces.Repositories;
using ContactApplication.Domain;
using ContactApplication.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace ContactApplication.Infrastructure.Persistence.Repositories
{
    public class ContactRepository : IContactRepository
    {
        private readonly AppDbContext _context;
        protected readonly DbSet<Contact> _set;
        public ContactRepository(AppDbContext context)
        {
            _context = context;
            _set = _context.Set<Contact>();
        }

        public async Task<Contact> CreateAsync(Contact contact, CancellationToken cancellationToken)
        {
            await _set.AddAsync(contact, cancellationToken);
            await _context.SaveChangesAsync(cancellationToken);
            return contact;
        }

        public async Task DeleteAsync(Guid id, CancellationToken cancellationToken = default)
        {
            await _set.Where(x => x.Id == id).ExecuteDeleteAsync(cancellationToken);
        }

        public async Task<Contact> GetByIdAsync(Guid id, CancellationToken cancellationToken)
        {
            var answer = await _set.Where(d => d.Id == id).FirstOrDefaultAsync(cancellationToken);
            return answer;
        }

        public async Task<PagedResult<Contact>> GetAllAsync(int pageNumber, int pageSize, CancellationToken cancellationToken)
        {
            var query = _set.AsQueryable();

            var totalItems = await query.CountAsync(cancellationToken);

            var items = await query
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync(cancellationToken);

            return new PagedResult<Contact>(
                items,
                totalItems,
                pageNumber,
                pageSize
            );
        }

        public async Task<Contact> UpdateAsync(Contact contact, CancellationToken cancellationToken)
        {
            _set.Update(contact);
            await _context.SaveChangesAsync(cancellationToken);
            return contact;
        }
    }
}
