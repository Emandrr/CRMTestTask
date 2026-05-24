using ContactApplication.Application.Dto.Contacts;
using ContactApplication.Domain;

namespace ContactApplication.Application.Interfaces.Services
{
    public interface IContactService
    {
        Task<PagedResult<ContactResponseDto>> GetAllAsync(int pageNumber, int pageSize, CancellationToken cancellationToken);
        Task<ContactResponseDto> GetByIdAsync(Guid id, CancellationToken cancellationToken);
        Task<ContactResponseDto> CreateAsync(ContactRequestDto dto, CancellationToken cancellationToken);
        Task<ContactResponseDto> UpdateAsync(Guid id, ContactRequestDto dto, CancellationToken cancellationToken);
        Task DeleteAsync(Guid id, CancellationToken cancellationToken);
    }
}
