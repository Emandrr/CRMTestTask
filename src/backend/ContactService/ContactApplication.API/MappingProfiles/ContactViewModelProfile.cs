using AutoMapper;
using ContactApplication.API.ViewModels.Contacts;
using ContactApplication.Application.Dto.Contacts;
using ContactApplication.Domain;


namespace ContactApplication.API.MappingProfiles
{
    public class ContactViewModelProfile : Profile
    {
        public ContactViewModelProfile()
        {
            CreateMap<ContactRequestViewModel, ContactRequestDto>();

            CreateMap<ContactResponseDto, ContactResponseViewModel>();

            CreateMap(typeof(PagedResult<>), typeof(PagedResult<>));
        }
    }
}
