using System.Net;

namespace GlowLabWebUI.Models
{
    public class Order
    {
        public int Id { get; set; }
        public DateTime OrderDate { get; set; }
        public decimal TotalAmount { get; set; }
        public OrderStatus Status { get; set; }

        public int UserId { get; set; }
        public AppUser User { get; set; } = null!;

        public int AddressId { get; set; }
        public Address Address { get; set; } = null!;

        public ICollection<OrderItem> Items { get; set; } = new List<OrderItem>();
    }
}