using AutoMapper;
using ContactApplication.Application.Dto.Contacts;
using ContactApplication.Domain.Exceptions;
using ContactApplication.Application.Interfaces.Repositories;
using ContactApplication.Application.Interfaces.Services;
using ContactApplication.Domain;
using ContactApplication.Domain.Entities;

namespace ContactApplication.Application.Services
{
    public class ContactService : IContactService
    {
        private readonly IContactRepository _contactRepository;
        private readonly IMapper _mapper;

        public ContactService(IContactRepository contactRepository, IMapper mapper)
        {
            _contactRepository = contactRepository;
            _mapper = mapper;
        }

        public async Task<PagedResult<ContactResponseDto>> GetAllAsync(int pageNumber, int pageSize, CancellationToken cancellationToken)
        {
            var answer = await _contactRepository.GetAllAsync(pageNumber, pageSize, cancellationToken);

            var result = new PagedResult<ContactResponseDto>(
                _mapper.Map<List<ContactResponseDto>>(answer.Items),
                answer.TotalItems,
                answer.PageNumber,
                answer.PageSize
            );

            return result;
        }

        public async Task<ContactResponseDto> GetByIdAsync(Guid id, CancellationToken cancellationToken)
        {
            Contact contact = await CheckContactAsync(id, cancellationToken);

            ContactResponseDto answerDto = _mapper.Map<ContactResponseDto>(contact);

            return answerDto;
        }

        public async Task<ContactResponseDto> CreateAsync(ContactRequestDto dto, CancellationToken cancellationToken)
        {
            Contact contact = _mapper.Map<Contact>(dto);

            var result = await _contactRepository.CreateAsync(contact, cancellationToken);

            ContactResponseDto answerDto = _mapper.Map<ContactResponseDto>(result);

            return answerDto;
        }

        public async Task<ContactResponseDto> UpdateAsync(Guid id, ContactRequestDto dto, CancellationToken cancellationToken)
        {
            Contact contact = await CheckContactAsync(id, cancellationToken);

            _mapper.Map(dto, contact);
            contact.Id = id;

            var result = await _contactRepository.UpdateAsync(contact, cancellationToken);

            ContactResponseDto answerDto = _mapper.Map<ContactResponseDto>(result);

            return answerDto;
        }

        public async Task DeleteAsync(Guid id, CancellationToken cancellationToken)
        {
            await CheckContactAsync(id, cancellationToken);

            await _contactRepository.DeleteAsync(id, cancellationToken);
        }

        private async Task<Contact> CheckContactAsync(Guid id, CancellationToken cancellationToken)
        {
            Contact contact = await _contactRepository.GetByIdAsync(id, cancellationToken);

            if (contact == null)
            {
                throw new NotFoundException($"Contact with id {id} was not found");
            }

            return contact;
        }
    }
}