namespace backend.Controllers
{
    using backend.Data;
    using backend.Models;
    using Microsoft.AspNetCore.Authorization;
    using Microsoft.AspNetCore.Identity;
    using Microsoft.AspNetCore.Mvc;
    using Microsoft.EntityFrameworkCore;

    [Route("api/[controller]")]
    [ApiController]
    public class ArticleController(ApplicationDbContext context) : ControllerBase
    {
        private readonly ApplicationDbContext _context = context;

        [HttpGet]
        public async Task<IActionResult> GetArticles()
        {
            var articles = await _context.Articles.ToListAsync();
            return Ok(articles);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetArticle(int id)
        {
            var articles = await _context.Articles.FindAsync(id);
            return Ok(articles);
        }

        [Authorize(AuthenticationSchemes = "Identity.Application,Identity.Bearer")]
        [HttpPost]
        public async Task<IActionResult> PostArticle(Article article)
        {
            _context.Articles.Add(article);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetArticles),
                new { id = article.Id },
                article
            );

        }

        [Authorize(AuthenticationSchemes = "Identity.Application,Identity.Bearer")]
        [HttpPut("{id}")]
        public async Task<IActionResult> PutAsync(int id, Article NewArticle)
        {
            var Article = await _context.Articles.FindAsync(id);
            if (Article == null) return NotFound();
            Article.Title = NewArticle.Title;
            Article.Content = NewArticle.Content;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [Authorize(AuthenticationSchemes = "Identity.Application,Identity.Bearer")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteAsync(int id)
        {
            var Article = await _context.Articles.FindAsync(id);
            if (Article == null) return NotFound();
            _context.Articles.Remove(Article);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}