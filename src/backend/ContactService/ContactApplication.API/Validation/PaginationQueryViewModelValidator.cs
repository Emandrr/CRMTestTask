using ContactApplication.API.Constants;
using ContactApplication.API.ViewModels;
using FluentValidation;

namespace ContactApplication.API.Validation
{
    public class PaginationQueryViewModelValidator : AbstractValidator<PaginationQueryViewModel>
    {
        public PaginationQueryViewModelValidator()
        {
            RuleFor(x => x.pageNumber)
                .GreaterThanOrEqualTo(ValidationConstants.MinimumPageNumber)
                .WithMessage($"Page number must be greater than or equal to {ValidationConstants.MinimumPageNumber}");

            RuleFor(x => x.pageSize)
                .GreaterThanOrEqualTo(ValidationConstants.MinimumPageSize)
                .LessThanOrEqualTo(ValidationConstants.MaximumPageSize)
                .WithMessage($"Page size must be between {ValidationConstants.MinimumPageSize} and {ValidationConstants.MaximumPageSize}");
        }
    }
}
