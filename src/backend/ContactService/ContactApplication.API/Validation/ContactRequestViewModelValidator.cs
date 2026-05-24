using ContactApplication.API.Constants;
using ContactApplication.API.ViewModels.Contacts;
using FluentValidation;

namespace ContactApplication.API.Validation
{
    public class ContactRequestViewModelValidator : AbstractValidator<ContactRequestViewModel>
    {
        public ContactRequestViewModelValidator()
        {
            RuleFor(x => x.Name)
                .NotEmpty()
                .MinimumLength(ValidationConstants.MinimumNameLength)
                .MaximumLength(ValidationConstants.MaximumNameLength)
                .WithMessage($"Name must be between {ValidationConstants.MinimumNameLength} and {ValidationConstants.MaximumNameLength} characters");

            RuleFor(x => x.MobilePhone)
                .NotEmpty()
                .Matches(ValidationConstants.PhoneNumberRegex)
                .WithMessage("Phone number is invalid");

            RuleFor(x => x.JobTitle)
                .NotEmpty()
                .MinimumLength(ValidationConstants.MinimumJobTitleLength)
                .MaximumLength(ValidationConstants.MaximumJobTitleLength)
                .WithMessage($"Job title must be between {ValidationConstants.MinimumJobTitleLength} and {ValidationConstants.MaximumJobTitleLength} characters");

            RuleFor(x => x.BirthDate)
                .InclusiveBetween(
                    DateTime.UtcNow.Date.AddYears(-ValidationConstants.MaximumAgeYears),
                    DateTime.UtcNow.Date.AddYears(-ValidationConstants.MinimumAgeYears))
                .WithMessage(
                    $"Birth date must correspond to age between {ValidationConstants.MinimumAgeYears} and {ValidationConstants.MaximumAgeYears} years");
        }
    }
}
