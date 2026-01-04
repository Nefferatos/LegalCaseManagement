using LegalCaseApi.Models;
using Microsoft.EntityFrameworkCore;

namespace LegalCaseApi.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<CaseItem> Cases { get; set; }
    }
}
