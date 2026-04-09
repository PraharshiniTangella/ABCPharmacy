using ABCPharmacy.API.Models;

namespace ABCPharmacy.API.Repositories
{
    public interface IMedicineRepository
    {
        Task<List<Medicine>> GetAllAsync();
        Task AddAsync(Medicine medicine);
    }
}
