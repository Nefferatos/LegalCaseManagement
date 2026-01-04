using Microsoft.AspNetCore.Mvc;
using LegalCaseApi.Data;
using LegalCaseApi.Models;
using Microsoft.EntityFrameworkCore;

namespace LegalCaseApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CasesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CasesController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var cases = await _context.Cases.ToListAsync();
            return Ok(cases);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var existing = await _context.Cases.FindAsync(id);
            if (existing == null) return NotFound(new { error = "Case not found" });
            return Ok(existing);
        }

[HttpPost]
public async Task<IActionResult> Create(CaseItem item)
{
    var today = DateTime.Now.ToString("yyyyMMdd");

    var lastCase = await _context.Cases
        .OrderByDescending(c => c.Id)
        .FirstOrDefaultAsync();

    var nextNumber = lastCase == null
        ? 1
        : int.Parse(lastCase.CaseNumber.Split('-').Last()) + 1;

    item.CaseNumber = $"CASE-{today}-{nextNumber:D4}";
    item.CreatedAt = DateTime.Now;

    _context.Cases.Add(item);
    await _context.SaveChangesAsync();

    return Ok(item);
}

[HttpPut("{id}")]
public async Task<IActionResult> Update(int id, CaseItem item)
{
    var existing = await _context.Cases.FindAsync(id);
    if (existing == null) return NotFound(new { error = "Case not found" });

    existing.CaseNumber = item.CaseNumber;
    existing.ClientName = item.ClientName;
    existing.CaseTitle = item.CaseTitle;
    existing.Status = item.Status;
    existing.Address = item.Address;
    existing.Contact = item.Contact;
    existing.CaseIssue = item.CaseIssue;

    await _context.SaveChangesAsync();
    return Ok(existing);
}


        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var existing = await _context.Cases.FindAsync(id);
            if (existing == null) return NotFound(new { error = "Case not found" });

            _context.Cases.Remove(existing);
            await _context.SaveChangesAsync();
            return Ok(new { message = "Case deleted successfully", deletedCase = existing });
        }
    }
}
