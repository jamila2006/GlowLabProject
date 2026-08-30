namespace GlowLabWebUI.Models
{
    public class SkinQuizResult
    {
        public int Id { get; set; }
        public string ResultSkinType { get; set; } = string.Empty;
        public DateTime TakenAt { get; set; }

        public int UserId { get; set; }
        public AppUser User { get; set; } = null!;
    }
}
