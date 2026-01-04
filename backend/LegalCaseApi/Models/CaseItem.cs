using System.ComponentModel.DataAnnotations;

namespace LegalCaseApi.Models
{
    public class CaseItem
    {
        public int Id { get; set; }

        [Required]
        public string CaseNumber { get; set; } = string.Empty;

        [Required]
        public string ClientName { get; set; } = string.Empty;

        [Required]
        public string Address { get; set; } = string.Empty;

        [Required]
        [Phone]
        public string Contact { get; set; } = string.Empty;

        [Required]
        public string CaseTitle { get; set; } = string.Empty;

        [Required]
        public string CaseIssue { get; set; } = string.Empty;

        [Required]
        public string Status { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; } = DateTime.Now;
    }
}
