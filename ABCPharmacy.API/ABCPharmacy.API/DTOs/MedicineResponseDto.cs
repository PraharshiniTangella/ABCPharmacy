namespace ABCPharmacy.API.DTOs
{
    public class MedicineResponseDto
    {
        public Guid Id { get; set; }
        public string FullName { get; set; }
        public DateTime ExpiryDate { get; set; }
        public int Quantity { get; set; }
        public decimal Price { get; set; }
        public string Brand { get; set; }
        public bool IsExpiringSoon { get; set; }
        public bool IsLowStock { get; set; }
    }
}
