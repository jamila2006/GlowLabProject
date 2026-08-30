namespace GlowLabWebUI.Models
{
    public class SkinQuizOption
    {
        public int Id { get; set; }
        public string Text { get; set; } = string.Empty;
        public string SkinTypeValue { get; set; } = string.Empty; // bu cavab hansı dəri tipinə "səs verir"

        public int QuestionId { get; set; }
        public SkinQuizQuestion Question { get; set; } = null!;
    }
}
