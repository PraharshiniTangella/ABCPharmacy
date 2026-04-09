using ABCPharmacy.API.DTOs;
using ABCPharmacy.API.Models;

namespace ABCPharmacy.API.Services
{
    public interface IMedicineService
    {
        Task<List<MedicineResponseDto>> GetAllAsync();
        Task AddAsync(MedicineDto dto);
    }
}
