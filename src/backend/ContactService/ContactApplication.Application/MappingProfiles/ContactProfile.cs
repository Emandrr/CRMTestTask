using AutoMapper;
using ContactApplication.Application.Dto.Contacts;
using ContactApplication.Domain;
using ContactApplication.Domain.Entities;

namespace ContactApplication.Application.MappingProfiles
{
    public class ContactProfile : Profile
    {
        public ContactProfile()
        {
            CreateMap<ContactRequestDto, Contact>();

            CreateMap<Contact, ContactResponseDto>();

            CreateMap(typeof(PagedResult<>), typeof(PagedResult<>));
        }
    }
}
