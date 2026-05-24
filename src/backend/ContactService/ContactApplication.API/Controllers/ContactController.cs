using AutoMapper;
using ContactApplication.API.ViewModels;
using ContactApplication.API.ViewModels.Contacts;
using ContactApplication.Application.Dto.Contacts;
using ContactApplication.Application.Interfaces.Services;
using ContactApplication.Domain;
using FluentValidation;
using Microsoft.AspNetCore.Mvc;

namespace ContactApplication.API.Controllers
{
    [Route("api/contacts")]
    [ApiController]
    public class ContactController : ControllerBase
    {
        private readonly IContactService _contactService;
        private readonly IMapper _mapper;
        private readonly IValidator<PaginationQueryViewModel> _paginationValidator;
        private readonly IValidator<ContactRequestViewModel> _requestValidator;

        public ContactController(
            IContactService contactService,
            IMapper mapper,
            IValidator<PaginationQueryViewModel> paginationValidator,
            IValidator<ContactRequestViewModel> requestValidator)
        {
            _contactService = contactService;
            _mapper = mapper;
            _paginationValidator = paginationValidator;
            _requestValidator = requestValidator;
        }

        [HttpGet]
        public async Task<PagedResult<ContactResponseViewModel>> GetAll([FromQuery] PaginationQueryViewModel query, CancellationToken cancellationToken)
        {
            await _paginationValidator.ValidateAndThrowAsync(query, cancellationToken);

            var pagedResult = await _contactService.GetAllAsync(query.pageNumber, query.pageSize, cancellationToken);

            var result = _mapper.Map<PagedResult<ContactResponseViewModel>>(pagedResult);

            return result;
        }

        [HttpGet("{id}")]
        public async Task<ContactResponseViewModel> GetById([FromRoute] Guid id, CancellationToken cancellationToken)
        {
            var contact = await _contactService.GetByIdAsync(id, cancellationToken);

            var result = _mapper.Map<ContactResponseViewModel>(contact);

            return result;
        }

        [HttpPost]
        public async Task<ContactResponseViewModel> Create([FromBody] ContactRequestViewModel model, CancellationToken cancellationToken)
        {
            await _requestValidator.ValidateAndThrowAsync(model, cancellationToken);

            var dto = _mapper.Map<ContactRequestDto>(model);

            var contact = await _contactService.CreateAsync(dto, cancellationToken);

            var result = _mapper.Map<ContactResponseViewModel>(contact);

            return result;
        }

        [HttpPut("{id}")]
        public async Task<ContactResponseViewModel> Update([FromRoute] Guid id, [FromBody] ContactRequestViewModel model, CancellationToken cancellationToken)
        {
            await _requestValidator.ValidateAndThrowAsync(model, cancellationToken);

            var dto = _mapper.Map<ContactRequestDto>(model);

            var contact = await _contactService.UpdateAsync(id, dto, cancellationToken);

            var result = _mapper.Map<ContactResponseViewModel>(contact);

            return result;
        }

        [HttpDelete("{id}")]
        public async Task Delete([FromRoute] Guid id, CancellationToken cancellationToken)
        {
            await _contactService.DeleteAsync(id, cancellationToken);
        }
    }
}