namespace backend.Models;

public class Article
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;

    public string PostDate { get; set; } = string.Empty;

    public string PostedBy { get; set; } = string.Empty;

}