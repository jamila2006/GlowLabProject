using System.ComponentModel.DataAnnotations;

namespace GlowLabWebUI.Models
{
    public class Category
    {
        public int Id { get; set; }
        [Required(ErrorMessage ="Kateqoriya bos ola bilmez.")]
        [MinLength(3, ErrorMessage ="Kateqoriya 3 simvoldan az olmamalidir.")]
        public string Name { get; set; } = string.Empty;
        public string? ImageUrl { get; set; }

        // Müəlliminizin izləmə və Soft Delete sahələri:
        public bool IsActive { get; set; } = true;
        public DateTime CreatedAt { get; set; } = DateTime.Now;
        public DateTime? UpdatedDate { get; set; }
        public bool IsDelete { get; set; } = false;
        public DateTime? DeletedDate { get; set; }

        public ICollection<Product>? Products { get; set; } = new List<Product>();
    }
}