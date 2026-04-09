using ABCPharmacy.API.Models;
using System.Text.Json;

namespace ABCPharmacy.API.Repositories
{
    public class MedicineRepository : IMedicineRepository
    {
        private readonly string _filePath = "Data/medicines.json";

        public async Task<List<Medicine>> GetAllAsync()
        {
            if (!File.Exists(_filePath))
                return new List<Medicine>();

            var json = await File.ReadAllTextAsync(_filePath);
            return JsonSerializer.Deserialize<List<Medicine>>(json) ?? new();
        }

        public async Task AddAsync(Medicine medicine)
        {
            var data = await GetAllAsync();
            data.Add(medicine);

            var json = JsonSerializer.Serialize(data);
            await File.WriteAllTextAsync(_filePath, json);
        }
    }
}
