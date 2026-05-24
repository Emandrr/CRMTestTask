namespace ContactApplication.API.Constants
{
    public static class ValidationConstants
    {
        public const int MinimumNameLength = 2;

        public const int MaximumNameLength = 100;

        public const int MinimumJobTitleLength = 2;

        public const int MaximumJobTitleLength = 100;

        public const int MinimumPageNumber = 1;

        public const int MinimumPageSize = 1;

        public const int MaximumPageSize = 100;

        public const int MinimumAgeYears = 1;

        public const int MaximumAgeYears = 120;

        public const string PhoneNumberRegex = @"^\+?[1-9]\d{7,14}$";
    }
}
