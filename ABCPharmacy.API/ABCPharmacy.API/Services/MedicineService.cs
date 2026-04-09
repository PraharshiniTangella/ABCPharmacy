using ABCPharmacy.API.DTOs;
using ABCPharmacy.API.Models;
using ABCPharmacy.API.Repositories;

namespace ABCPharmacy.API.Services
{
    public class MedicineService : IMedicineService
    {
        private readonly IMedicineRepository _repo;

        public MedicineService(IMedicineRepository repo)
        {
            _repo = repo;
        }

        public async Task<List<MedicineResponseDto>> GetAllAsync()
        {
            var data = await _repo.GetAllAsync();

            return data.Select(med => new MedicineResponseDto
            {
                Id = med.Id,
                FullName = med.FullName,
                ExpiryDate = med.ExpiryDate,
                Quantity = med.Quantity,
                Price = med.Price,
                Brand = med.Brand,
                IsExpiringSoon = (med.ExpiryDate - DateTime.UtcNow).TotalDays < 30,
                IsLowStock = med.Quantity < 10
            }).ToList();
        }

        public async Task AddAsync(MedicineDto dto)
        {
            var med = new Medicine
            {
                Id = Guid.NewGuid(),
                FullName = dto.FullName,
                Notes = dto.Notes,
                ExpiryDate = dto.ExpiryDate,
                Quantity = dto.Quantity,
                Price = dto.Price,
                Brand = dto.Brand
            };

            await _repo.AddAsync(med);
        }
    }
}
