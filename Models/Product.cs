using System.ComponentModel.DataAnnotations;

namespace GlowLabWebUI.Models
{
    public class Product
    {
        public int Id { get; set; }
        [StringLength(maximumLength:50, MinimumLength =3)]
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public decimal Price { get; set; }
        public decimal? DiscountPrice { get; set; }
        public int StockQuantity { get; set; }
        public string SkinType { get; set; } = string.Empty; // "Dry", "Oily", "Combination" və s.
        public bool IsOrganic { get; set; } = true;

        public bool IsActive { get; set; } = false; // Redaktor yaradır, rəhbər/admin təsdiqləyəndə true olur
        public DateTime CreatedAt { get; set; } = DateTime.Now;
        public DateTime? UpdatedDate { get; set; } // Redaktə olunma tarixi
        public bool IsDelete { get; set; } = false; // Soft Delete (satışdan çıxarılanda true olur)
        public DateTime? DeletedDate { get; set; } // Silinmə tarixi

        public int CategoryId { get; set; }
        public Category Category { get; set; } = null!;

        public ICollection<ProductImage> Images { get; set; } = new List<ProductImage>();
        public ICollection<Review> Reviews { get; set; } = new List<Review>();
        public ICollection<CartItem> CartItems { get; set; } = new List<CartItem>();
        public ICollection<OrderItem> OrderItems { get; set; } = new List<OrderItem>();
        public ICollection<WishlistItem> WishlistItems { get; set; } = new List<WishlistItem>();
    }
}